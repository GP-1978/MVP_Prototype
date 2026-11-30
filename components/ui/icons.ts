"use client";

// Curated icons. Prefer ONE library per screen:
//  - Material icons with Material components
//  - Lucide icons with Tailwind components
// Need another icon? Import it from "@mui/icons-material/<Name>" or "lucide-react" directly in
// components/ (owners) — screens should extend this list via the owners.

// Material icons
export { default as MuiAdd } from "@mui/icons-material/Add";
export { default as MuiSearch } from "@mui/icons-material/Search";
export { default as MuiSettings } from "@mui/icons-material/Settings";
export { default as MuiDelete } from "@mui/icons-material/Delete";
export { default as MuiEdit } from "@mui/icons-material/Edit";
export { default as MuiClose } from "@mui/icons-material/Close";
export { default as MuiCheck } from "@mui/icons-material/Check";
export { default as MuiMenu } from "@mui/icons-material/Menu";
export { default as MuiPerson } from "@mui/icons-material/Person";
export { default as MuiHome } from "@mui/icons-material/Home";
export { default as MuiInfo } from "@mui/icons-material/Info";
export { default as MuiWarning } from "@mui/icons-material/Warning";
export { default as MuiError } from "@mui/icons-material/Error";
export { default as MuiChevronRight } from "@mui/icons-material/ChevronRight";

// Lucide icons
export {
  Plus as LucidePlus,
  Search as LucideSearch,
  Settings as LucideSettings,
  Trash2 as LucideTrash,
  Pencil as LucidePencil,
  X as LucideX,
  Check as LucideCheck,
  Menu as LucideMenu,
  User as LucideUser,
  House as LucideHome,
  Info as LucideInfo,
  TriangleAlert as LucideWarning,
  CircleAlert as LucideError,
  ChevronRight as LucideChevronRight,
} from "lucide-react";
