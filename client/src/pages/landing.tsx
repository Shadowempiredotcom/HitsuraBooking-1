import { useState } from "react";
import { useLocation } from "wouter";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Bus, CalendarCheck, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export default function Landing() {
  const [, setLocation] = useLocation();
  const [providerForm, setProviderForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    email: "",
    password: "",
    name: "",
    username: "",
    profession: "",
    bio: "",
    location: ""
  });
  const [clientCode, setClientCode] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, user } = useAuth();
  const { toast } = useToast();

  // Redirect if already logged in
  if (user) {
    setLocation("/dashboard");
    return null;
  }

  const handleProviderLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn(providerForm.email, providerForm.password);
      toast({ title: "Success", description: "Logged in successfully" });
      setLocation("/dashboard");
    } catch (error) {
      console.error('Login error:', error);
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Login failed",
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProviderSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signUp(signupForm.email, signupForm.password, {
        name: signupForm.name,
        username: signupForm.username,
        profession: signupForm.profession,
        bio: signupForm.bio,
        location: signupForm.location
      });
      toast({ 
        title: "Success", 
        description: "Account created! Please check your email to verify your account." 
      });
      setIsSignup(false);
    } catch (error) {
      console.error('Signup error:', error);
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Signup failed",
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClientAccess = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock client access - redirect to booking page
    setLocation("/booking/maria-santos");
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/20 min-h-screen" data-testid="landing-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="text-center">
          <div className="mb-8">
            <Logo size="lg" className="mx-auto mb-4" />
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6" data-testid="heading-welcome">
              Welcome to <span className="text-primary">Hitsura</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12" data-testid="text-subtitle">
              Simplify your service booking experience. Connect with providers and manage appointments effortlessly.
            </p>
          </div>
          
          {/* Login/Signup Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Provider Login */}
            <Card data-testid="card-provider-login">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Bus className="text-primary text-xl" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Service Provider</h3>
                  <p className="text-muted-foreground">Manage your services and bookings</p>
                </div>
                
                {!isSignup ? (
                  <form onSubmit={handleProviderLogin} className="space-y-4" data-testid="form-provider-login">
                    <div>
                      <Label htmlFor="provider-email" className="block text-sm font-medium text-foreground mb-2">Email</Label>
                      <Input
                        id="provider-email"
                        type="email"
                        placeholder="provider@example.com"
                        value={providerForm.email}
                        onChange={(e) => setProviderForm({ ...providerForm, email: e.target.value })}
                        required
                        data-testid="input-provider-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="provider-password" className="block text-sm font-medium text-foreground mb-2">Password</Label>
                      <Input
                        id="provider-password"
                        type="password"
                        placeholder="••••••••"
                        value={providerForm.password}
                        onChange={(e) => setProviderForm({ ...providerForm, password: e.target.value })}
                        required
                        data-testid="input-provider-password"
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading} data-testid="button-provider-signin">
                      {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                      {loading ? "Signing In..." : "Sign In as Provider"}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleProviderSignup} className="space-y-4" data-testid="form-provider-signup">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="signup-name" className="block text-sm font-medium text-foreground mb-2">Full Name</Label>
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder="Maria Santos"
                          value={signupForm.name}
                          onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                          required
                          data-testid="input-signup-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="signup-username" className="block text-sm font-medium text-foreground mb-2">Username</Label>
                        <Input
                          id="signup-username"
                          type="text"
                          placeholder="maria-santos"
                          value={signupForm.username}
                          onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                          required
                          data-testid="input-signup-username"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="signup-email" className="block text-sm font-medium text-foreground mb-2">Email</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="provider@example.com"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        required
                        data-testid="input-signup-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="signup-password" className="block text-sm font-medium text-foreground mb-2">Password</Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="••••••••"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        required
                        data-testid="input-signup-password"
                      />
                    </div>
                    <div>
                      <Label htmlFor="signup-profession" className="block text-sm font-medium text-foreground mb-2">Profession</Label>
                      <Input
                        id="signup-profession"
                        type="text"
                        placeholder="Professional Hairdresser"
                        value={signupForm.profession}
                        onChange={(e) => setSignupForm({ ...signupForm, profession: e.target.value })}
                        data-testid="input-signup-profession"
                      />
                    </div>
                    <div>
                      <Label htmlFor="signup-location" className="block text-sm font-medium text-foreground mb-2">Location</Label>
                      <Input
                        id="signup-location"
                        type="text"
                        placeholder="Makati, Metro Manila"
                        value={signupForm.location}
                        onChange={(e) => setSignupForm({ ...signupForm, location: e.target.value })}
                        data-testid="input-signup-location"
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={loading} data-testid="button-provider-signup">
                      {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                      {loading ? "Creating Account..." : "Create Provider Account"}
                    </Button>
                  </form>
                )}
                
                <div className="mt-4 text-center">
                  <button 
                    onClick={() => setIsSignup(!isSignup)}
                    className="text-sm text-primary hover:underline" 
                    data-testid="link-toggle-auth"
                  >
                    {isSignup ? "Already have an account? Sign In" : "Create Provider Account"}
                  </button>
                </div>
              </CardContent>
            </Card>
            
            {/* Client Access */}
            <Card data-testid="card-client-access">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CalendarCheck className="text-secondary text-xl" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Book a Service</h3>
                  <p className="text-muted-foreground">Find and book appointments easily</p>
                </div>
                
                <form onSubmit={handleClientAccess} className="space-y-4" data-testid="form-client-access">
                  <div>
                    <Label htmlFor="client-code" className="block text-sm font-medium text-foreground mb-2">Provider URL or Code</Label>
                    <Input
                      id="client-code"
                      type="text"
                      placeholder="maria-santos or MS123"
                      value={clientCode}
                      onChange={(e) => setClientCode(e.target.value)}
                      required
                      data-testid="input-client-code"
                    />
                  </div>
                  <Button type="submit" variant="secondary" className="w-full" data-testid="button-find-provider">
                    Find Provider
                  </Button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center mb-3">Popular Providers</p>
                  <div className="flex justify-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation("/booking/maria-santos")}
                      data-testid="button-popular-maria"
                    >
                      Maria Santos
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation("/booking/juan-cruz")}
                      data-testid="button-popular-juan"
                    >
                      Juan Cruz
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
