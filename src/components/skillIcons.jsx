import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiShadcnui,
  SiNodedotjs, SiExpress, SiMongodb, SiRedis, SiDocker, SiGithubactions, SiGit, SiGithub,
  SiPostman, SiClaude, SiOpencode,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";
import {
  ListTree, Gauge, Workflow, ArrowUpDown, Network, Scale, ServerCog, MessagesSquare, Globe, Layers,
} from "lucide-react";

// color: brand colour. null -> follows the theme text colour (so it stays visible in dark mode)
const brand = (Icon, color) => ({ Icon, color });

const skillIcons = {
  HTML5: brand(SiHtml5, "#E34F26"),
  CSS3: brand(SiCss, "#1572B6"),
  JavaScript: brand(SiJavascript, "#F7DF1E"),
  TypeScript: brand(SiTypescript, "#3178C6"),
  React: brand(SiReact, "#087EA4"),
  "Next.js": brand(SiNextdotjs, null),
  "Tailwind CSS": brand(SiTailwindcss, "#06B6D4"),
  "UI Component Libraries": brand(SiShadcnui, null),

  "Node.js": brand(SiNodedotjs, "#5FA04E"),
  "Express.js": brand(SiExpress, null),

  MongoDB: brand(SiMongodb, "#47A248"),
  Redis: brand(SiRedis, "#FF4438"),
  Indexing: brand(ListTree, "#F59E0B"),
  "Aggregation Pipeline": brand(Layers, "#8B5CF6"),

  Docker: brand(SiDocker, "#2496ED"),
  "CI/CD": brand(Workflow, "#10B981"),
  "GitHub Actions": brand(SiGithubactions, "#2088FF"),

  Git: brand(SiGit, "#F05032"),
  GitHub: brand(SiGithub, null),

  Postman: brand(SiPostman, "#FF6C37"),

  "Client-Server Architecture": brand(Network, "#3B82F6"),
  "Load Balancing": brand(Scale, "#14B8A6"),
  "Rate Limiting": brand(Gauge, "#EF4444"),
  "Horizontal Scaling": brand(ArrowUpDown, "#6366F1"),
  "Message Queues": brand(MessagesSquare, "#F97316"),
  CDN: brand(Globe, "#0EA5E9"),

  Claude: brand(SiClaude, "#D97757"),
  "OpenAI Codex": brand(RiOpenaiFill, null),
  "Open Code": brand(SiOpencode, null),
};

export default skillIcons;
