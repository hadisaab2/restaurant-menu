import React, { useState } from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import axios from "axios";
import SplashEditor, { cleanName } from "../SplashEditor";

jest.mock("axios");

const PREVIEW = {
  html: "<!doctype html><html><body><div id=\"mg-splash\"></div></body></html>",
  brand: { bg: "#faf8f4", ink: "#141414", bar: "#c8201a" },
  defaults: { bg: "#faf8f4", ink: "#141414", bar: "#c8201a" },
};

// A tiny stand-in for react-hook-form's watch / setValue on theme.[key] fields.
function Harness({ initial = {}, onSet }) {
  const [form, setForm] = useState(initial);
  const watch = (name) => form[name];
  const setValue = (name, v) => {
    onSet && onSet(name, v);
    setForm((f) => ({ ...f, [name]: v }));
  };
  return <SplashEditor restaurantId={296} defaultLanguage="ar" watch={watch} setValue={setValue} />;
}

beforeEach(() => {
  jest.useFakeTimers();
  axios.get.mockResolvedValue({ data: PREVIEW });
});
afterEach(() => jest.useRealTimers());

const flush = async () => {
  await act(async () => {
    jest.advanceTimersByTime(300);
  });
};

test("asks the server for the preview with hex-only values and the store's language", async () => {
  render(<Harness initial={{ "theme.[splashBackground]": "#1a1a2e", "theme.[splashBar]": "red", "theme.[backgroundColor]": "#FAF8F4" }} />);
  await flush();
  expect(axios.get).toHaveBeenCalled();
  const [url, opts] = axios.get.mock.calls[axios.get.mock.calls.length - 1];
  expect(url).toMatch(/\/superadmin\/restaurants\/296\/splash-preview$/);
  expect(opts.params).toMatchObject({ bg: "#1a1a2e", bar: "", ink: "", themeBg: "#FAF8F4", logo: "on", lang: "ar" });
  expect(opts.headers.Authorization).toMatch(/^Bearer /);
  expect(screen.getByTitle("Loading screen preview").getAttribute("sandbox")).toBe("allow-same-origin"); // never allow-scripts
});

test("editing writes the theme keys; the slow state and the language reach the preview", async () => {
  const sets = [];
  render(<Harness onSet={(n, v) => sets.push([n, v])} />);
  await flush();
  fireEvent.change(screen.getByLabelText("Background hex"), { target: { value: "#0F003B" } });
  fireEvent.click(screen.getByLabelText("Show the logo"));
  fireEvent.change(screen.getByLabelText(/Brand name/), { target: { value: `Joe's "Grill" <b>;{}` } });
  fireEvent.click(screen.getByText("Slow connection"));
  fireEvent.click(screen.getByText("EN"));
  await flush();
  expect(sets).toEqual(expect.arrayContaining([
    ["theme.[splashBackground]", "#0F003B"],
    ["theme.[splashLogo]", "off"],
    ["theme.[splashName]", "Joe’s ”Grill” b"],
  ]));
  const opts = axios.get.mock.calls[axios.get.mock.calls.length - 1][1];
  expect(opts.params).toMatchObject({ bg: "#0F003B", logo: "off", name: "Joe’s ”Grill” b", state: "slow", lang: "en" });
});

test("“Use theme colours” clears the three colours", async () => {
  const sets = [];
  render(<Harness initial={{ "theme.[splashBackground]": "#000000", "theme.[splashInk]": "#ffffff" }} onSet={(n, v) => sets.push([n, v])} />);
  await flush();
  fireEvent.click(screen.getByText("Use theme colours"));
  expect(sets).toEqual([["theme.[splashBackground]", ""], ["theme.[splashBar]", ""], ["theme.[splashInk]", ""]]);
});

test("low contrast is pointed out", async () => {
  axios.get.mockResolvedValue({ data: { ...PREVIEW, brand: { bg: "#ffffff", ink: "#eeeeee", bar: "#f5f5f5" } } });
  render(<Harness />);
  await flush();
  expect(screen.getByText(/text colour is hard to read/)).toBeTruthy();
  expect(screen.getByText(/bar is hard to see/)).toBeTruthy();
});

test("cleanName keeps the name acceptable to the server", () => {
  expect(cleanName("a".repeat(60))).toHaveLength(40);
  expect(cleanName("O'Neil\u0007 <x>")).toBe("O’Neil x");
});
