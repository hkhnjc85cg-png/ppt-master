import { motion } from 'framer-motion';

export function CoverSlide() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#003366] via-[#001a33] to-[#000d1a]">
      {/* 背景图片 */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent('Air China airplane flying above clouds at sunset, dramatic sky, professional aviation photography, cinematic lighting')}&image_size=landscape_16_9')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* 凤凰标志 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative">
          {/* 凤凰图案 */}
          <svg width="200" height="200" viewBox="0 0 200 200" className="drop-shadow-2xl">
            <defs>
              <linearGradient id="phoenixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E60012" />
                <stop offset="50%" stopColor="#FF4D4D" />
                <stop offset="100%" stopColor="#E60012" />
              </linearGradient>
            </defs>
            {/* 凤凰主体 */}
            <path
              d="M100 20 C60 40, 40 80, 50 120 C55 140, 70 160, 100 180 C130 160, 145 140, 150 120 C160 80, 140 40, 100 20 Z"
              fill="url(#phoenixGradient)"
              opacity="0.9"
            />
            {/* 翅膀 */}
            <path
              d="M100 60 C80 70, 60 90, 40 100 C60 95, 80 85, 100 80 C120 85, 140 95, 160 100 C140 90, 120 70, 100 60 Z"
              fill="url(#phoenixGradient)"
              opacity="0.8"
            />
            {/* 尾羽 */}
            <path
              d="M100 140 C90 150, 80 170, 70 190 C85 175, 95 160, 100 150 C105 160, 115 175, 130 190 C120 170, 110 150, 100 140 Z"
              fill="url(#phoenixGradient)"
              opacity="0.7"
            />
          </svg>
        </div>
      </motion.div>

      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute bottom-32 left-0 right-0 text-center"
      >
        <h1 className="text-6xl font-bold text-white mb-4 tracking-wider">
          中国国际航空公司
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-2xl text-[#E60012] font-medium tracking-widest"
        >
          载旗飞行 · 连接世界
        </motion.p>
      </motion.div>

      {/* 英文名称 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute top-8 right-8 text-right"
      >
        <p className="text-white/60 text-lg font-light tracking-widest">AIR CHINA</p>
        <p className="text-white/40 text-sm mt-1">Star Alliance Member</p>
      </motion.div>

      {/* 底部装饰线 */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E60012] to-transparent"
      />
    </div>
  );
}
