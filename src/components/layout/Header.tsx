import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/theme-provider";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Menu,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import schoolMartLogo from "../../assets/schmartlogo.png";

const Header = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header className="bg-background border-b border-border shadow-card">
      {/* Top Bar */}
      <div className="bg-secondary/50 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <div className="flex space-x-6">
              <a
                href="#"
                className="hover:text-foreground transition-smooth text-[13px]"
              >
                About Us
              </a>

              <a
                href="#"
                className="hover:text-foreground transition-smooth text-[13px]"
              >
                Order Tracking
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-primary font-medium text-[13px]">
                📞 +254 11252 9019
              </span>
              <span className="text-[13px]">24/7 Support Center</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-foreground flex gap-x-[10px]">
              <img
                className="w-[30px]"
                src={schoolMartLogo}
                alt="school-mart-logo"
              />
              <span className="text-primary">
                School <span className="text-destructive">Mart</span>
              </span>
            </h1>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search products..."
                className="w-full pl-4 pr-12 py-2 rounded-lg border-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Button
                size="sm"
                variant="hero"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 px-3"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Search Icon - Mobile */}
          <div className="md:hidden flex-1 flex justify-center">
            <Button variant="ghost" size="icon" className="hover:bg-secondary">
              <Search className="h-5 w-5" />
            </Button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="hover:bg-secondary"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-secondary"
              >
                <Heart className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-secondary"
              >
                <User className="h-5 w-5" />
              </Button>
            </div>

            {/* Cart - always visible */}
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-secondary"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </Button>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-secondary"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem onClick={toggleTheme}>
                    {theme === "light" ? (
                      <>
                        <Moon className="h-4 w-4 mr-2" /> Dark Mode
                      </>
                    ) : (
                      <>
                        <Sun className="h-4 w-4 mr-2" /> Light Mode
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Heart className="h-4 w-4 mr-2" /> Wishlist
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <User className="h-4 w-4 mr-2" /> Account
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-8 h-12">
            <Button
              variant="hero"
              size="sm"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Categories
            </Button>
            <div className="flex space-x-6 text-primary-foreground">
              <a
                href="#"
                className="hover:text-primary-foreground/80 transition-smooth font-medium"
              >
                Home
              </a>

              <a
                href="#"
                className="hover:text-primary-foreground/80 transition-smooth font-medium"
              >
                Shop
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
