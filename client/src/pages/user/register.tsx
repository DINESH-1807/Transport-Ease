import { useState } from "react";
import { useLocation } from "wouter";
import { Helmet } from "react-helmet";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import GlassCard from "@/components/ui/glass-card";
import { Link } from "wouter";

const formSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" }),
  confirmPassword: z.string(),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms and conditions" }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof formSchema>;

const UserRegister = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsRegistering(true);
    try {
      // This is just a simplified example. In a real app, you would submit to your API
      console.log("Registration data:", data);
      
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      toast({
        title: "Registration Successful",
        description: "Your account has been created. You can now log in.",
      });
      
      navigate("/user/login");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "There was an error registering your account. Please try again.",
      });
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>User Registration - TransportEase</title>
        <meta 
          name="description" 
          content="Create your account on TransportEase to book vehicles for your events and travels" 
        />
      </Helmet>
      
      <section className="py-20 mt-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-6">Create Your Account</h2>
                <p className="text-lg text-gray-600 mb-8">
                  Sign up to access exclusive features and manage your transportation bookings.
                </p>
                
                {/* App screenshot or illustration */}
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                    alt="TransportEase App Interface"
                    className="rounded-xl shadow-xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-full p-4 shadow-lg">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
              
              {/* Registration Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <GlassCard className="rounded-xl p-8">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-gray-700 font-medium mb-2" htmlFor="firstName">
                          First Name
                        </label>
                        <Input
                          id="firstName"
                          type="text"
                          className="form-input w-full px-4 py-3 rounded-lg border"
                          placeholder="John"
                          {...register("firstName")}
                        />
                        {errors.firstName && (
                          <p className="mt-1 text-sm text-red-500">{errors.firstName.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2" htmlFor="lastName">
                          Last Name
                        </label>
                        <Input
                          id="lastName"
                          type="text"
                          className="form-input w-full px-4 py-3 rounded-lg border"
                          placeholder="Doe"
                          {...register("lastName")}
                        />
                        {errors.lastName && (
                          <p className="mt-1 text-sm text-red-500">{errors.lastName.message}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="your@email.com"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                      )}
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-gray-700 font-medium mb-2" htmlFor="phone">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="+91 98765 43210"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
                      )}
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-gray-700 font-medium mb-2" htmlFor="password">
                        Password
                      </label>
                      <Input
                        id="password"
                        type="password"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="••••••••"
                        {...register("password")}
                      />
                      {errors.password && (
                        <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-2">
                        Password must be at least 8 characters with a number and special character.
                      </p>
                    </div>
                    
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 font-medium mb-2"
                        htmlFor="confirmPassword"
                      >
                        Confirm Password
                      </label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="••••••••"
                        {...register("confirmPassword")}
                      />
                      {errors.confirmPassword && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.confirmPassword.message}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center mb-6">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="terms" {...register("terms")} />
                        <label
                          htmlFor="terms"
                          className="text-sm text-gray-700"
                        >
                          I agree to the{" "}
                          <a href="#" className="text-primary hover:text-primary-dark">
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a href="#" className="text-primary hover:text-primary-dark">
                            Privacy Policy
                          </a>
                        </label>
                      </div>
                    </div>
                    {errors.terms && (
                      <p className="mt-1 mb-4 text-sm text-red-500">{errors.terms.message}</p>
                    )}
                    
                    <Button
                      type="submit"
                      disabled={isRegistering}
                      className="btn-animate w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded-lg transition-colors duration-300 shadow-md"
                    >
                      {isRegistering ? "Creating Account..." : "Create Account"}
                    </Button>
                  </form>
                  
                  <div className="mt-6 text-center">
                    <p className="text-gray-600">
                      Already have an account?{" "}
                      <Link href="/user/login">
                        <a className="text-primary hover:text-primary-dark font-medium">
                          Log in
                        </a>
                      </Link>
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserRegister;
