import { motion } from 'framer-motion';
import { Globe, Phone, Mail, ExternalLink } from 'lucide-react';

export function EndSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#003366] via-[#001a33] to-[#000d1a] flex flex-col items-center justify-center">
      {/* 凤凰标志动画 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="mb-12"
      >
        <svg width="150" height="150" viewBox="0 0 200 200" className="drop-shadow-2xl">
          <defs>
            <linearGradient id="phoenixGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E60012" />
              <stop offset="50%" stopColor="#FF4D4D" />
              <stop offset="100%" stopColor="#E60012" />
            </linearGradient>
          </defs>
          <path
            d="M100 20 C60 40, 40 80, 50 120 C55 140, 70 160, 100 180 C130 160, 145 140, 150 120 C160 80, 140 40, 100 20 Z"
            fill="url(#phoenixGradient3)"
            opacity="0.9"
          />
          <path
            d="M100 60 C80 70, 60 90, 40 100 C60 95, 80 85, 100 80 C120 85, 140 95, 160 100 C140 90, 120 70, 100 60 Z"
            fill="url(#phoenixGradient3)"
            opacity="0.8"
          />
          <path
            d="M100 140 C90 150, 80 170, 70 190 C85 175, 95 160, 100 150 C105 160, 115 175, 130 190 C120 170, 110 150, 100 140 Z"
            fill="url(#phoenixGradient3)"
            opacity="0.7"
          />
        </svg>
      </motion.div>

      {/* 愿景 */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-5xl font-bold text-white mb-4"
      >
        全球领先的航空公司
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-xl text-[#E60012] mb-12"
      >
        载旗飞行 · 连接世界
      </motion.p>

      {/* 联系方式 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex gap-8 mb-12"
      >
        <div className="flex items-center gap-3 text-white/60">
          <Globe className="w-5 h-5" />
          <span>www.airchina.com.cn</span>
        </div>
        <div className="flex items-center gap-3 text-white/60">
          <Phone className="w-5 h-5" />
          <span>400-100-1066</span>
        </div>
      </motion.div>

      {/* 股票代码 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="flex gap-6 mb-16"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
          <p className="text-white/40 text-xs mb-1">上海证券交易所</p>
          <p className="text-white font-bold">601111.SH</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
          <p className="text-white/40 text-xs mb-1">香港联合交易所</p>
          <p className="text-white font-bold">00753.HK</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
          <p className="text-white/40 text-xs mb-1">伦敦证券交易所</p>
          <p className="text-white font-bold">AIRC</p>
        </div>
      </motion.div>

      {/* 底部信息 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="text-center"
      >
        <p className="text-white/40 text-sm mb-2">中国国际航空股份有限公司</p>
        <p className="text-white/30 text-xs">Air China Limited · Star Alliance Member Since 2007</p>
      </motion.div>

      {/* 装饰线 */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E60012] to-transparent"
      />
    </div>
  );
}
