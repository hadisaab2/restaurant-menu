import styled from "styled-components";
import { IoMdClose } from "react-icons/io";
import { FaStar } from "react-icons/fa";

export const Container = styled.div`
  position: ${(props) => (props.isPage ? "relative" : "fixed")};
  bottom: ${(props) => props.isPage ? "auto" : props.showPopup === "feedback" ? "var(--browser-bottom, 0px)" : "-100%"};
  visibility: ${(props) => props.isPage ? "visible" : props.showPopup === "feedback" ? "visible" : "hidden"};
  left: ${(props) => (props.isPage ? "auto" : "0")};
  right: ${(props) => (props.isPage ? "auto" : "0")};
  min-height: ${(props) => (props.isPage ? "calc(var(--app-vh, 1vh) * 100)" : "calc(var(--app-vh, 1vh) * 70)")};
  max-height: ${(props) => (props.isPage ? "none" : "calc(var(--app-vh, 1vh) * 90)")};
  background-color: ${(props) => props.theme?.popupbackgroundColor || "#ffffff"};
  width: 100%;
  transition: ${(props) => (props.isPage ? "none" : "all 0.8s ease-in-out")};
  border-top-right-radius: ${(props) => (props.isPage ? "0" : "60px")};
  border-top-left-radius: ${(props) => (props.isPage ? "0" : "60px")};
  box-shadow: ${(props) =>
    props.isPage ? "none" : "0 -4px 10px rgba(0, 0, 0, 0.2)"};
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1500;
  padding: ${(props) => (props.isPage ? "24px 16px" : "16px")};
  padding-bottom: 20px;
  overflow-y: auto;
  
  @media (max-width: 768px) {
    padding: ${(props) => (props.isPage ? "20px 14px" : "14px")};
    padding-bottom: 20px;
  }
`;

export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 20px;margin-top: 20px;
  direction: ${(props) => (props.activeLanguage === "ar" ? "rtl" : "ltr")};
`;

export const Close = styled(IoMdClose)`
  font-size: 20px;
  cursor: pointer;
  color: ${(props) => props.theme?.popupTextColor || "#333333"};
  flex-shrink: 0;
  background: transparent;
  border: none;
  padding: 4px;
  line-height: 1;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`;

export const Title = styled.h2`
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  color: ${(props) => props.theme?.popupTextColor || "#333333"};
  text-align: center;
  flex: 1;
  direction: ${(props) => (props.activeLanguage === "ar" ? "rtl" : "ltr")};
`;

export const FormContainer = styled.form`
  width: 90%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom:60px;
  direction: ${(props) => (props.activeLanguage === "ar" ? "rtl" : "ltr")};
`;

export const InputRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 280px) {
    flex-direction: column;
    gap: 8px;
  }
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme?.popupTextColor || "#333333"};
  margin-top: 2px;
  text-align: ${(props) => (props.activeLanguage === "ar" ? "right" : "left")};
`;

export const StarContainer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: ${(props) => (props.activeLanguage === "ar" ? "flex-end" : "flex-start")};
  margin-bottom: 6px;
`;

export const Star = styled.div`
  font-size: 32px;
  color: ${(props) =>
    props.active
      ? props.theme?.mainColor || "#ffc107"
      : "#e0e0e0"};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: scale(1.1);
  }

  svg {
    filter: ${(props) => (props.active ? "drop-shadow(0 0 3px rgba(255, 193, 7, 0.5))" : "none")};
  }
`;

export const Input = styled.input`
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border: 1px solid ${(props) => props.theme?.mainColor || "#007bff"}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${(props) => props.theme?.backgroundColor || "#ffffff"};
  color: ${(props) => props.theme?.textColor || "#333333"};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${(props) => props.theme?.mainColor || "#007bff"};
    box-shadow: 0 0 0 3px ${(props) => props.theme?.mainColor || "#007bff"}15;
  }

  &::placeholder {
    color: ${(props) => props.theme?.textColor || "#666666"}50;
  }
  
  @media (max-width: 320px) {
    width: 100%;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${(props) => props.theme?.mainColor || "#007bff"}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${(props) => props.theme?.backgroundColor || "#ffffff"};
  color: ${(props) => props.theme?.textColor || "#333333"};
  outline: none;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${(props) => props.theme?.mainColor || "#007bff"};
    box-shadow: 0 0 0 3px ${(props) => props.theme?.mainColor || "#007bff"}15;
  }

  &::placeholder {
    color: ${(props) => props.theme?.textColor || "#666666"}50;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  background-color: ${(props) => props.theme?.mainColor || "#007bff"};
  color: ${(props) => props.theme?.backgroundColor || "#ffffff"};
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme?.mainColor || "#007bff"}dd;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${(props) => props.theme?.mainColor || "#007bff"}40;
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.div`
  color: #dc3545;
  font-size: 14px;
  padding: 10px;
  background-color: #f8d7da;
  border-radius: 6px;
  text-align: center;
`;

export const SuccessMessage = styled.div`
  color: #28a745;
  font-size: 14px;
  padding: 10px;
  background-color: #d4edda;
  border-radius: 6px;
  text-align: center;
`;

