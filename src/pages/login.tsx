import { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/button";

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // console.log("Email:", email);
    // console.log("Password:", password);
    // console.log("Confirm Password:", cpassword);

    const data = { phoneNumber, password };

    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      console.log(result);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-1 justify-center items-center -mt-20">
      <div className="flex flex-col w-full max-w-sm">
        <form id="register-form" onSubmit={handleSubmit}>
          <InputField
            id="phonenumber"
            label="Phone Number"
            type="text"
            placeholder="Enter phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <InputField
            id="password"
            type="password"
            label="Password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex justify-center p-1">
            <Button id="login" type="submit">
              Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
