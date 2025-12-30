import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useState } from "react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [logoError, setLogoError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);

  const handleLogin = () => {
    if (email && email.includes("@")) {
      // Handle login logic here
      console.log("Login email:", email);
      // Navigate to home page
      router.push("/home");
    } else {
      alert("Please enter a valid email address");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "85vw",
        backgroundColor: "#FDF8F2",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        p: { xs: 2, md: 3 },
        boxSizing: "border-box",
      }}
    >
      {/* Top Bar - Logo and Need Help */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            height: "48px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {logoError && fallbackError ? (
            <Typography
              sx={{
                background: "linear-gradient(135deg, #9C6ADE 0%, #E91E63 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 700,
                fontSize: { xs: 24, md: 28 },
                fontFamily: "inherit",
              }}
            >
              Artloom
            </Typography>
          ) : (
            <img
              src="/logo%20(2).png"
              alt="Artloom"
              onError={() => {
                if (!logoError) {
                  setLogoError(true);
                } else {
                  setFallbackError(true);
                }
              }}
              style={{
                height: "48px",
                width: "auto",
                objectFit: "contain",
              }}
            />
          )}
        </Box>

        {/* Need Help Link */}
        <Link
          href="#"
          sx={{
            color: "#666",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 500,
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          Need Help?
        </Link>
      </Box>

      {/* Main Card */}
      <Box
        sx={{
          display: "flex",
          backgroundColor: "#FFFFFF",
          borderRadius: "32px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
          overflow: "hidden",
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* LEFT SECTION - Artwork Preview */}
        <Box
          sx={{
            width: "50%",
            backgroundColor: "#F6EEE4",
            p: 4,
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Back Link */}
          <Link
            href="#"
            onClick={() => router.back()}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              color: "#000",
              textDecoration: "none",
              mb: 2,
              "&:hover": { textDecoration: "underline" },
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 18 }} />
            <Typography sx={{ fontSize: 14 }}>Back</Typography>
          </Link>

          {/* Notification Box */}
          <Box
            sx={{
              backgroundColor: "#E8D4F0",
              borderRadius: "12px",
              p: 1.5,
              mb: 3,
              maxWidth: 200,
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: "#6B2C91",
                mb: 0.5,
              }}
            >
              Secure access
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: "#6B2C91",
              }}
            >
              Magic link sent
            </Typography>
          </Box>

          {/* Artwork Preview Card */}
          <Box
            sx={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              maxWidth: 300,
            }}
          >
            {/* Artwork Image */}
            <Box
              sx={{
                position: "relative",
                width: "100%",
                flex: 1,
                backgroundColor: "#F8F8F8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <img
                src="/Intersect.png"
                alt="Abstract Soul"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fit",
                }}
              />
              {/* Heart Icon */}
              <Box
                sx={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 24,
                  height: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FavoriteIcon
                  sx={{
                    fontSize: 20,
                    color: "#E91E63",
                  }}
                />
              </Box>
            </Box>

            {/* Artwork Info */}
            <Box sx={{ p: 2 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#1A1A1A",
                  mb: 0.5,
                }}
              >
                Abstract Soul
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#666",
                  mb: 2,
                }}
              >
                Your Store Preview
              </Typography>

              {/* Live Status and Manage */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <FiberManualRecordIcon
                    sx={{
                      fontSize: 8,
                      color: "#4CAF50",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#4CAF50",
                      fontWeight: 500,
                    }}
                  >
                    Live
                  </Typography>
                </Box>
                <Link
                  href="#"
                  sx={{
                    fontSize: 12,
                    color: "#9C6ADE",
                    textDecoration: "none",
                    fontWeight: 500,
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Manage
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* RIGHT SECTION - Login Form */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            p: { xs: 4, md: 6 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "auto",
            boxSizing: "border-box",
          }}
        >
          {/* Back Link for Mobile */}
          <Link
            href="#"
            onClick={() => router.back()}
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 0.5,
              color: "#000",
              textDecoration: "none",
              mb: 3,
              "&:hover": { textDecoration: "underline" },
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 18 }} />
            <Typography sx={{ fontSize: 14 }}>Back</Typography>
          </Link>

          {/* Title */}
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: { xs: 28, md: 36 },
              mb: 1,
              fontFamily: "'Playfair Display', serif",
              color: "#3B2A1A",
            }}
          >
            Artist Login
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontSize: 14,
              color: "#666",
              mb: 4,
              lineHeight: 1.6,
            }}
          >
            Enter your email to receive a secure magic login link.
          </Typography>

          {/* Email Input */}
          <Typography
            sx={{
              fontWeight: 600,
              mb: 1,
              fontSize: 14,
              color: "#1A1A1A",
            }}
          >
            Email address
          </Typography>

          <TextField
            fullWidth
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            size="small"
            sx={{
              mb: 4,
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#F8F8F8",
                borderRadius: "12px",
                "& fieldset": {
                  borderColor: "#E0E0E0",
                },
                "&:hover fieldset": {
                  borderColor: "#D0D0D0",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#9C6ADE",
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <EmailOutlinedIcon
                  sx={{ mr: 1.5, color: "#999", fontSize: 18 }}
                />
              ),
            }}
          />

          {/* Login Button */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleLogin}
            endIcon={<ArrowForwardIcon />}
            sx={{
              py: 1.5,
              borderRadius: "999px",
              backgroundColor: "#3B2A1A",
              color: "#FFFFFF",
              textTransform: "none",
              fontSize: 16,
              fontWeight: 500,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#2A1F15",
                boxShadow: "0px 4px 12px rgba(59, 42, 26, 0.3)",
              },
            }}
          >
            Continue with Email
          </Button>
        </Box>
      </Box>
    </Box>
  );
}




