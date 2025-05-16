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
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import GlassCard from "@/components/ui/glass-card";
import { Link } from "wouter";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  companyName: z.string().optional(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" }),
  confirmPassword: z.string(),
  city: z.string().min(1, { message: "Please select a city" }),
  vehicleTypes: z.object({
    bus: z.boolean().optional(),
    van: z.boolean().optional(),
    car: z.boolean().optional(),
    luxury: z.boolean().optional(),
  }),
  additionalInfo: z.string().optional(),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms and conditions" }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof formSchema>;

const OwnerRegister = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      password: "",
      confirmPassword: "",
      city: "",
      vehicleTypes: {
        bus: false,
        van: false,
        car: false,
        luxury: false,
      },
      additionalInfo: "",
      terms: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsRegistering(true);
    try {
      // This is just a simplified example. In a real app, you would submit to your API
      console.log("Owner Registration data:", data);
      
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      toast({
        title: "Registration Successful",
        description: "Your owner account has been created. You can now log in and add your vehicles.",
      });
      
      navigate("/owner/login");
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

  const handleCityChange = (value: string) => {
    setValue("city", value);
  };

  return (
    <>
      <Helmet>
        <title>Owner Registration - TransportEase</title>
        <meta 
          name="description" 
          content="Register as a vehicle owner to list your vehicles on TransportEase and start earning" 
        />
      </Helmet>
      
      <section className="py-20 mt-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-gray-900 mb-4">
              Register as a Vehicle Owner
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              List your vehicles on our platform and start earning by renting them out for events and functions.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="rounded-xl p-8">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2" htmlFor="fullName">
                        Full Name
                      </label>
                      <Input
                        id="fullName"
                        type="text"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="John Doe"
                        {...register("fullName")}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div>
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
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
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
                    <div>
                      <label className="block text-gray-700 font-medium mb-2" htmlFor="companyName">
                        Company Name (Optional)
                      </label>
                      <Input
                        id="companyName"
                        type="text"
                        className="form-input w-full px-4 py-3 rounded-lg border"
                        placeholder="Your Company Ltd."
                        {...register("companyName")}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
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
                    </div>
                    <div>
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
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="city">
                      City
                    </label>
                    <Select onValueChange={handleCityChange}>
                      <SelectTrigger className="w-full form-input px-4 py-3 rounded-lg border">
                        <SelectValue placeholder="Select your city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mumbai">Mumbai</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="bangalore">Bangalore</SelectItem>
                        <SelectItem value="hyderabad">Hyderabad</SelectItem>
                        <SelectItem value="chennai">Chennai</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>
                    )}
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">
                      Vehicle Types Available (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center">
                        <Checkbox
                          id="typeBus"
                          {...register("vehicleTypes.bus")}
                        />
                        <label htmlFor="typeBus" className="ml-2 block text-gray-700">
                          Buses
                        </label>
                      </div>
                      <div className="flex items-center">
                        <Checkbox
                          id="typeVan"
                          {...register("vehicleTypes.van")}
                        />
                        <label htmlFor="typeVan" className="ml-2 block text-gray-700">
                          Vans
                        </label>
                      </div>
                      <div className="flex items-center">
                        <Checkbox
                          id="typeCar"
                          {...register("vehicleTypes.car")}
                        />
                        <label htmlFor="typeCar" className="ml-2 block text-gray-700">
                          Cars
                        </label>
                      </div>
                      <div className="flex items-center">
                        <Checkbox
                          id="typeLuxury"
                          {...register("vehicleTypes.luxury")}
                        />
                        <label htmlFor="typeLuxury" className="ml-2 block text-gray-700">
                          Luxury
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="additionalInfo"
                    >
                      Additional Information
                    </label>
                    <Textarea
                      id="additionalInfo"
                      className="form-input w-full px-4 py-3 rounded-lg border"
                      rows={4}
                      placeholder="Tell us about your vehicles and services..."
                      {...register("additionalInfo")}
                    />
                  </div>
                  
                  <div className="flex items-center mb-6">
                    <Checkbox id="terms" {...register("terms")} />
                    <label htmlFor="terms" className="ml-2 block text-gray-700">
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:text-primary-dark">
                        Terms of Service
                      </a>
                      ,{" "}
                      <a href="#" className="text-primary hover:text-primary-dark">
                        Privacy Policy
                      </a>
                      , and{" "}
                      <a href="#" className="text-primary hover:text-primary-dark">
                        Vehicle Owner Agreement
                      </a>
                    </label>
                  </div>
                  {errors.terms && (
                    <p className="mt-1 mb-4 text-sm text-red-500">{errors.terms.message}</p>
                  )}
                  
                  <Button
                    type="submit"
                    disabled={isRegistering}
                    className="btn-animate w-full bg-secondary hover:bg-secondary-dark text-white font-medium py-3 rounded-lg transition-colors duration-300 shadow-md"
                  >
                    {isRegistering ? "Registering..." : "Register as Vehicle Owner"}
                  </Button>
                </form>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OwnerRegister;
