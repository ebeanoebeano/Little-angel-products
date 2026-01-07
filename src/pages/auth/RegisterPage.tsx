import React, { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShoppingCart, X, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import { authApi } from "@/services/api"; // Make sure this export is correct
import { toast } from "sonner"; // Adjust this if you’re using a different toast lib

// === UI ELEMENTS === //
const Button = ({ className = "", ...props }) => (
  <button
    {...props}
    className={`p-2 rounded-lg font-medium transition-colors ${className}`}
  />
);

const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`p-2 border border-gray-300 rounded-lg w-full ${className}`}
  />
);

const Label = ({ className = "", ...props }) => (
  <label {...props} className={`text-sm font-medium ${className}`} />
);

const Card = ({ className = "", ...props }) => (
  <div
    {...props}
    className={`rounded-xl border bg-white text-gray-900 shadow-sm ${className}`}
  />
);

const CardHeader = ({ className = "", ...props }) => (
  <div {...props} className={`flex flex-col space-y-1.5 p-6 ${className}`} />
);

const CardTitle = ({ className = "", ...props }) => (
  <h3
    {...props}
    className={`text-2xl font-semibold leading-none tracking-tight ${className}`}
  />
);

const CardDescription = ({ className = "", ...props }) => (
  <p {...props} className={`text-sm text-gray-500 ${className}`} />
);

const CardContent = ({ className = "", ...props }) => (
  <div {...props} className={`p-6 pt-0 ${className}`} />
);

const CardFooter = ({ className = "", ...props }) => (
  <div {...props} className={`flex items-center p-6 pt-0 ${className}`} />
);

// === Select component (simple) === //
const Select = ({ value, onChange, children }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="p-2 border border-gray-300 rounded-lg w-full bg-white"
  >
    {children}
  </select>
);

// === Terms Modal === //
const TermsAndConditionsModal = ({ isOpen, onClose, onAccept }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <Card
        className="w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CardHeader className="flex justify-between items-center border-b">
          <CardTitle>Terms & Conditions</CardTitle>
          <Button
            onClick={onClose}
            className="hover:bg-gray-100 p-1 rounded-full"
          >
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>

        <CardContent className="overflow-y-auto max-h-[70vh] text-sm text-gray-700 space-y-4">
          <section>
            <h4 className="font-semibold text-primary mb-1">
              1. Agreement to Terms
            </h4>
            <p>
              By accessing or using this platform, you agree to our Terms and
              Conditions. If you disagree, please do not use this service.
            </p>
          </section>

          <section>
            <h4 className="font-semibold text-primary mb-1">
              2. User Responsibility
            </h4>
            <p>
              You are responsible for safeguarding your account credentials and
              ensuring the accuracy of your registration details.
            </p>
          </section>

          <section>
            <h4 className="font-semibold text-primary mb-1">
              3. Limitation of Liability
            </h4>
            <p>
              We are not responsible for any damages resulting from use or
              inability to use this service.
            </p>
          </section>
        </CardContent>

        <CardFooter className="border-t flex justify-end">
          <Button
            onClick={onAccept}
            className="bg-primary text-white px-4 py-2 hover:bg-primary/90 rounded-lg flex items-center"
          >
            <Check className="h-4 w-4 mr-2" /> I Understand & Agree
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

// === MAIN COMPONENT === //
const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    phone: "",
    address: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }
    if (formData.password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    if (!termsAccepted) {
      return toast.error("Please accept Terms & Conditions");
    }

    try {
      setIsLoading(true);
      const res = await authApi.registerUser(formData);
      toast.success("Account created successfully! Please log in.");
      navigate("/auth/login");
    } catch (error) {
      console.error(error);
      toast.error(
        error?.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalAccept = useCallback(() => {
    setTermsAccepted(true);
    setShowTermsModal(false);
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 flex justify-center items-center p-4 bg-gradient-to-br from-white via-gray-50 to-primary/5">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Create Account
            </CardTitle>
            <CardDescription>
              Join us and start your shopping journey
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label>Phone</Label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label>Gender</Label>
                <Select
                  value={formData.gender}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, gender: value }))
                  }
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Select>
              </div>

              <div>
                <Label>Address</Label>
                <Input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label>Password</Label>
                <div className="relative">
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <Button
                    type="button"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              <div>
                <Label>Confirm Password</Label>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <span>
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    className="text-primary underline"
                  >
                    Terms and Conditions
                  </button>
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-3">
              <Button
                type="submit"
                disabled={!termsAccepted || isLoading}
                className={`w-full text-white py-2 rounded-lg ${
                  termsAccepted
                    ? "bg-gradient-to-r from-primary to-accent hover:shadow-lg"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>

              <p className="text-sm text-gray-600 text-center">
                Already have an account?{" "}
                <Link
                  to="/auth/login"
                  className="text-primary hover:underline font-medium"
                >
                  Sign in
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>

        {/* Terms Modal */}
        <TermsAndConditionsModal
          isOpen={showTermsModal}
          onClose={() => setShowTermsModal(false)}
          onAccept={handleModalAccept}
        />
      </div>
    </>
  );
};

export default RegisterPage;
