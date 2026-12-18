import * as Icons from '../components/ToolIcons.jsx'

// Skills tab data. Add a new tool here and it shows up on the page.
export const skillGroups = [
  {
    label: 'Web',
    tools: [
      { name: 'HTML', Icon: Icons.Html },
      { name: 'CSS', Icon: Icons.Css },
      { name: 'JavaScript', Icon: Icons.JavaScript },
      { name: 'TypeScript', Icon: Icons.TypeScript },
      { name: 'React', Icon: Icons.ReactLogo },
      { name: 'PHP', Icon: Icons.Php },
      { name: 'Java', Icon: Icons.Java },
      { name: 'Supabase', Icon: Icons.Supabase },
    ],
  },
  {
    label: 'IoT & Networking',
    tools: [
      { name: 'ESP32', Icon: Icons.Esp32 },
      { name: 'C++', Icon: Icons.Cpp },
      { name: 'Packet Tracer', Icon: Icons.PacketTracer },
    ],
  },
  {
    label: 'Tools',
    tools: [
      { name: 'VS Code', Icon: Icons.VsCode },
      { name: 'GitHub', Icon: Icons.GitHub },
      { name: 'Figma', Icon: Icons.Figma },
      { name: 'Vercel', Icon: Icons.Vercel },
    ],
  },
]
