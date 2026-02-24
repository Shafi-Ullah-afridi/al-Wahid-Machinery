import React, { useState } from "react";
import { toast } from "react-toastify";

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);

  const [userData, setUserData] = useState({
    name: "Shafi Ullah",
    email: "shafi@example.com",
    phone: "0301-1234567",
    gender: "Male",
    dob: "2000-01-01",
    image: "https://via.placeholder.com/150",
    address: {
      line1: "Street 10",
      line2: "Lahore, Pakistan",
    },
  });

  const saveProfile = () => {
    toast.success("Profile updated (local only)");
    setIsEdit(false);
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-6">
      
      {/* Profile Image */}
      <div className="flex justify-center">
        {isEdit ? (
          <label className="cursor-pointer">
            <img
              className="w-32 h-32 rounded-full object-cover opacity-80 border"
              src={image ? URL.createObjectURL(image) : userData.image}
              alt=""
            />
            <input
              type="file"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
        ) : (
          <img
            className="w-32 h-32 rounded-full object-cover border"
            src={userData.image}
            alt=""
          />
        )}
      </div>

      {/* Name */}
      <div className="text-center mt-4">
        {isEdit ? (
          <input
            className="bg-gray-100 text-2xl font-semibold text-center rounded px-2"
            value={userData.name}
            onChange={(e) =>
              setUserData({ ...userData, name: e.target.value })
            }
          />
        ) : (
          <p className="text-2xl font-semibold">{userData.name}</p>
        )}
      </div>

      <hr className="my-6" />

      {/* CONTACT INFO */}
      <p className="text-neutral-500 font-medium mb-3">
        CONTACT INFORMATION
      </p>

      <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-sm">
        <p>Email</p>
        <p className="text-blue-600">{userData.email}</p>

        <p>Phone</p>
        {isEdit ? (
          <input
            className="bg-gray-100 rounded px-2"
            value={userData.phone}
            onChange={(e) =>
              setUserData({ ...userData, phone: e.target.value })
            }
          />
        ) : (
          <p>{userData.phone}</p>
        )}

        <p>Address</p>
        {isEdit ? (
          <input
            className="bg-gray-100 rounded px-2"
            value={`${userData.address.line1}, ${userData.address.line2}`}
            onChange={(e) => {
              const [line1, ...rest] = e.target.value.split(",");
              setUserData({
                ...userData,
                address: {
                  line1: line1.trim(),
                  line2: rest.join(",").trim(),
                },
              });
            }}
          />
        ) : (
          <p className="text-gray-600">
            {userData.address.line1}, {userData.address.line2}
          </p>
        )}
      </div>

      <hr className="my-6" />

     
    

      {/* BUTTON */}
      <div className="flex justify-center mt-8">
        {isEdit ? (
          <button
            className="px-8 py-2 rounded-full bg-black text-white hover:opacity-90"
            onClick={saveProfile}
          >
            Save Information
          </button>
        ) : (
          <button
            className="px-8 py-2 rounded-full border hover:bg-black hover:text-white transition"
            onClick={() => setIsEdit(true)}
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
