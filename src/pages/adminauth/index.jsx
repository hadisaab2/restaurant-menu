import React, { useState } from "react";
import axios from "axios";
import {
  Container,
  ErrorMessage,
  FormContainer,
  HeaderContainer,
  InputsContainer,
  SubTitle,
  Title,
  inputStyle,
  LogoWrapper,   // 👈 new
  LogoImage,     // 👈 new
} from "./styles";
import { Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSignInQuery } from "../../apis/users/sign-in";
import { CHANGE_PASSWORD_URL } from "../../apis/URLs";
import { setCookie } from "../../utilities/manageCookies";
import { jwtDecode } from "jwt-decode";
import { RESTAURANTDASH, SUPERADMIN, SALESDASH } from "../../routes/URLs";
import { isNull } from "lodash";

const MIN_PASSWORD_LENGTH = 10;

// Message for a failed sign-in or password change, from the server answer.
export const signInErrorText = (error) => {
  const status = error?.response?.status;
  if (status === 429) return "Too many attempts. Please wait a few minutes and try again.";
  if (status === 401) return "Invalid credentials";
  return error?.response?.data?.message || "Invalid credentials";
};

export default function AdminSignin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState(null);
  // Set when the server says this login must choose its own password first.
  const [pendingToken, setPendingToken] = useState(null);
  const [newPassword, setNewPassword] = useState({ next: "", confirm: "" });
  const [saving, setSaving] = useState(false);

  const enterDashboard = (accessToken) => {
    const decodedToken = jwtDecode(accessToken);
    setCookie("accessToken", accessToken);
    setCookie("userInfo", JSON.stringify(decodedToken));
    localStorage.setItem("isLoggedIn", "true");
    setErrorMessage(null);

    if (decodedToken.role_id === 2) {
      navigate(RESTAURANTDASH);
    } else if (decodedToken.role_id === 4) {
      navigate(SALESDASH);
    } else {
      navigate(SUPERADMIN);
    }
  };

  const onSuccess = ({ data: { accessToken, must_change_password } }) => {
    if (must_change_password) {
      setErrorMessage(null);
      setPendingToken(accessToken);
      return;
    }
    enterDashboard(accessToken);
  };

  const handleOnChange = ({ target: { value, name } }) => {
    setCredentials({ ...credentials, [name]: value });
  };

  const { handleApiCall } = useSignInQuery({
    onSuccess,
    onError: (error) => {
      setErrorMessage(signInErrorText(error));
    },
  });

  const handleOnSubmit = () => handleApiCall(credentials);

  const handleChangePassword = async () => {
    if (newPassword.next.length < MIN_PASSWORD_LENGTH) {
      setErrorMessage(`Choose a password of at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (newPassword.next !== newPassword.confirm) {
      setErrorMessage("The two passwords do not match.");
      return;
    }
    if (newPassword.next === credentials.password) {
      setErrorMessage("Choose a password different from the one you were given.");
      return;
    }
    setSaving(true);
    try {
      const { data } = await axios.post(
        CHANGE_PASSWORD_URL,
        { current_password: credentials.password, new_password: newPassword.next },
        { headers: { Authorization: `Bearer ${pendingToken}` } }
      );
      setPendingToken(null);
      enterDashboard(data.accessToken);
    } catch (error) {
      setErrorMessage(signInErrorText(error));
    } finally {
      setSaving(false);
    }
  };

  if (pendingToken) {
    return (
      <Container>
        <FormContainer>
          <HeaderContainer>
            <LogoWrapper>
              <LogoImage src="/main-logo.png" alt="Menugic logo" />
            </LogoWrapper>
            <Title>Choose your own password</Title>
            <SubTitle>
              This account was set up with a temporary password. Choose a new one of at least {MIN_PASSWORD_LENGTH} characters to continue.
            </SubTitle>
          </HeaderContainer>
          <form
            style={{ width: "100%" }}
            onSubmit={(e) => {
              e.preventDefault();
              handleChangePassword();
            }}
          >
            <InputsContainer>
              <TextField
                label="New password"
                type="password"
                variant="outlined"
                autoComplete="new-password"
                style={inputStyle}
                value={newPassword.next}
                onChange={(e) => setNewPassword({ ...newPassword, next: e.target.value })}
                error={!isNull(errorMessage)}
              />
              <TextField
                label="Repeat the new password"
                type="password"
                variant="outlined"
                autoComplete="new-password"
                style={inputStyle}
                value={newPassword.confirm}
                onChange={(e) => setNewPassword({ ...newPassword, confirm: e.target.value })}
                error={!isNull(errorMessage)}
              />
              {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
              <Button variant="contained" type="submit" disabled={saving} style={{ width: "80%", marginTop: "10px" }}>
                Save and continue
              </Button>
            </InputsContainer>
          </form>
        </FormContainer>
      </Container>
    );
  }

  return (
    <Container>
      <FormContainer>
        <HeaderContainer>
          {/* 🔹 Logo on top */}
          <LogoWrapper>
            <LogoImage src="/main-logo.png" alt="Menugic logo" />
          </LogoWrapper>

          <Title>Welcome to Menugic</Title>
          <SubTitle>
            Access your admin dashboard and manage your menu effortlessly.
          </SubTitle>
        </HeaderContainer>

        {/* Form to allow Enter key submit */}
        <form
          style={{ width: "100%" }}
          onSubmit={(e) => {
            e.preventDefault();
            handleOnSubmit();
          }}
        >
          <InputsContainer>
            <TextField
              label="Username"
              name="username"
              variant="outlined"
              style={inputStyle}
              onChange={handleOnChange}
              error={!isNull(errorMessage)}
            />
            <TextField
              label="Password"
              variant="outlined"
              type="password"
              name="password"
              style={inputStyle}
              onChange={handleOnChange}
              error={!isNull(errorMessage)}
            />

            {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}

            <Button
              variant="contained"
              type="submit"
              style={{ width: "80%", marginTop: "10px" }}
            >
              Sign in
            </Button>
          </InputsContainer>
        </form>
      </FormContainer>
    </Container>
  );
}
