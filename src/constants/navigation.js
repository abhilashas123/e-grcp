import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BusinessIcon from "@mui/icons-material/Business";
import SecurityIcon from "@mui/icons-material/Security";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import GavelIcon from "@mui/icons-material/Gavel";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

const navigationItems = [
  {
    id: 1,
    title: "Dashboard",
    icon: DashboardIcon,
    path: "/dashboard",
  },
  {
    id: 2,
    title: "Procurement",
    icon: ShoppingCartIcon,
    path: "/procurement",
  },
  {
    id: 3,
    title: "Vendors",
    icon: BusinessIcon,
    path: "/vendors",
  },
  {
    id: 4,
    title: "Risk Center",
    icon: SecurityIcon,
    path: "/risk",
  },
  {
    id: 5,
    title: "Compliance",
    icon: VerifiedUserIcon,
    path: "/compliance",
  },
  {
    id: 6,
    title: "Audit",
    icon: FactCheckIcon,
    path: "/audit",
  },
  {
    id: 7,
    title: "Approval",
    icon: GavelIcon,
    path: "/approval",
  },
  {
    id: 8,
    title: "Notifications",
    icon: NotificationsIcon,
    path: "/notifications",
  },
  {
    id: 9,
    title: "Reports",
    icon: AssessmentIcon,
    path: "/reports",
  },
  {
    id: 10,
    title: "Settings",
    icon: SettingsIcon,
    path: "/settings",
  },
];

export default navigationItems;