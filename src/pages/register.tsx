import { useState } from "react";
import Button from "../components/button";
import InputField from "../components/InputField";

export default function Register() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [unitNumber, setUnitNumber] = useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // console.log("Email:", email);
    // console.log("Password:", password);
    // console.log("Confirm Password:", cpassword);

    const data = { phoneNumber, fullName, unitNumber };

    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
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
      <div className="flex-col flex-1 w-full max-w-sm">
        <form
          id="register-form"
          onSubmit={handleSubmit}
        >
          <InputField
            id="phonenumber"
            label="Phone Number"
            type="text"
            placeholder="Enter phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)} 
          />
          <InputField
            id="name"
            label="Full Name"
            type="text"
            placeholder="Enter full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <InputField
            id="unit"
            label="Unit Number"
            type="text"
            placeholder="Enter unit number"
            value={unitNumber}
            onChange={(e) => setUnitNumber(e.target.value)}
          />
          <div className="flex justify-center p-1">
            <Button id="register" type="submit">
              Register
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
