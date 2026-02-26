import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    skills: "",
  });

  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [message, setMessage] = useState("");

  // Load saved data
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("profile"));

    if (savedData) {
      setFormData(savedData.formData);
      setPhoto(savedData.photo);
      setResume(savedData.resume);
      setResumeFile(savedData.resumeFile);
    }
  }, []);

  // Profile completion calculation
  const calculateProgress = () => {
    let filled = 0;
    const total = 5;

    if (formData.name) filled++;
    if (formData.email) filled++;
    if (formData.phone) filled++;
    if (formData.course) filled++;
    if (photo) filled++;

    return Math.round((filled / total) * 100);
  };

  const progress = calculateProgress();

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Photo upload
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Resume upload
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setResume(file.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeFile(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const profileData = {
      formData,
      photo,
      resume,
      resumeFile,
    };

    localStorage.setItem("profile", JSON.stringify(profileData));

    setMessage("Profile Updated Successfully ✅");

    // Redirect after success
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-200 to-indigo-300 p-6">

      <div className="backdrop-blur-lg bg-white/30 border border-white/40 shadow-2xl rounded-2xl w-full max-w-lg p-8">

        <h2 className="text-2xl font-bold text-purple-800 mb-4 text-center">
          Student Profile
        </h2>

        {/* Progress Bar */}
        <div className="mb-4">
          <p className="text-sm mb-1">Profile Completion: {progress}%</p>
          <div className="w-full bg-gray-300 rounded-full h-3">
            <div
              className="bg-purple-600 h-3 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Photo Preview */}
          {photo && (
            <div className="flex justify-center">
              <img
                src={photo}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border"
              />
            </div>
          )}

          {/* Inputs */}
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            placeholder="Phone"
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="text"
            name="course"
            value={formData.course}
            placeholder="Course"
            onChange={handleChange}
            className="w-full p-2 rounded border"
            required
          />

          <input
            type="text"
            name="skills"
            value={formData.skills}
            placeholder="Skills"
            onChange={handleChange}
            className="w-full p-2 rounded border"
          />

          {/* Photo Upload */}
          <div>
            <label className="block mb-1 font-medium">
              Upload Profile Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="w-full"
            />
          </div>

          {/* Resume Upload */}
          <div>
            <label className="block mb-1 font-medium">
              Upload Resume (PDF)
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleResumeChange}
              className="w-full"
            />

            {resume && (
              <p className="text-sm text-green-700 mt-1">
                Uploaded: {resume}
              </p>
            )}

            {/* Resume Download */}
            {resumeFile && (
              <a
                href={resumeFile}
                download={resume}
                className="text-blue-600 underline text-sm"
              >
                Download Resume
              </a>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700"
          >
            Update Profile
          </button>

        </form>

        {/* Success Message */}
        {message && (
          <p className="text-green-700 text-center mt-4 font-semibold">
            {message}
          </p>
        )}

      </div>
    </div>
  );
};

export default Profile;