import { motion } from "framer-motion";
import {
  Contact,
  Phone,
  Mail,
  User,
  Users,
  Star,
} from "lucide-react";

const orbitIcons = [
  {
    icon: Phone,
    color: "bg-blue-500",
    angle: 0,
  },
  {
    icon: Mail,
    color: "bg-purple-500",
    angle: 72,
  },
  {
    icon: User,
    color: "bg-cyan-500",
    angle: 144,
  },
  {
    icon: Users,
    color: "bg-pink-500",
    angle: 216,
  },
  {
    icon: Star,
    color: "bg-emerald-500",
    angle: 288,
  },
];

export default function Loader() {
  const orbitRadius = 170;

  return (
    <div className="fixed inset-0 z-[9999] bg-[#020617] overflow-hidden flex items-center justify-center">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[700px] h-[700px] bg-blue-600/10 blur-3xl rounded-full" />

      <div className="relative w-[500px] h-[500px] flex items-center justify-center">
        
        {/* CENTER ICON */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear",
          }}
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-28
            h-28
            rounded-full
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            flex
            items-center
            justify-center
            shadow-2xl
            z-20
          "
        >
          <div
            className="
              w-18
              h-18
              rounded-3xl
              bg-blue-600
              flex
              items-center
              justify-center
              shadow-lg
              shadow-blue-600/40
            "
          >
            <Contact size={40} className="text-white" />
          </div>
        </motion.div>

        {/* ORBIT SYSTEM */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "linear",
          }}
          className="absolute inset-0"
        >
          {orbitIcons.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `
                    translate(-50%, -50%)
                    rotate(${item.angle}deg)
                    translateX(${orbitRadius}px)
                  `,
                  transformOrigin: "center",
                }}
              >
                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "linear",
                  }}
                  className={`
                    w-18
                    h-18
                    rounded-3xl
                    ${item.color}
                    flex
                    items-center
                    justify-center
                    shadow-2xl
                    border
                    border-white/20
                  `}
                >
                  <Icon size={30} className="text-white" />
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}