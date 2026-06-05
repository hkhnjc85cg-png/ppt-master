import { motion } from 'framer-motion';

export function NetworkSlide() {
  const regions = [
    { name: '亚洲', routes: 45, color: '#E60012' },
    { name: '欧洲', routes: 28, color: '#3B82F6' },
    { name: '北美洲', routes: 15, color: '#10B981' },
    { name: '大洋洲', routes: 8, color: '#F59E0B' },
    { name: '非洲', routes: 6, color: '#8B5CF6' },
    { name: '南美洲', routes: 4, color: '#EC4899' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0a1628] to-[#1a2d4a] flex flex-col items-center justify-center p-16">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold text-white mb-4"
      >
        全球航线网络
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-gray-400 text-xl mb-12"
      >
        通达全球190多个国家（地区），覆盖1100多个目的地
      </motion.p>

      {/* 简化的世界地图 */}
      <div className="relative w-full max-w-5xl h-80 mb-12">
        {/* 地图背景 */}
        <div className="absolute inset-0 opacity-20">
          <svg viewBox="0 0 1000 500" className="w-full h-full">
            {/* 简化的大陆轮廓 */}
            <ellipse cx="250" cy="200" rx="120" ry="80" fill="#3B82F6" opacity="0.3" />
            <ellipse cx="500" cy="180" rx="150" ry="100" fill="#3B82F6" opacity="0.3" />
            <ellipse cx="700" cy="220" rx="100" ry="70" fill="#3B82F6" opacity="0.3" />
            <ellipse cx="850" cy="300" rx="80" ry="60" fill="#3B82F6" opacity="0.3" />
            <ellipse cx="550" cy="350" rx="60" ry="40" fill="#3B82F6" opacity="0.3" />
          </svg>
        </div>

        {/* 航线连接点 */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#E60012] shadow-lg shadow-[#E60012]/50"
        />

        {/* 目的地闪烁点 */}
        {[
          { x: 20, y: 30 }, { x: 35, y: 25 }, { x: 45, y: 35 },
          { x: 55, y: 20 }, { x: 65, y: 40 }, { x: 75, y: 30 },
          { x: 85, y: 45 }, { x: 30, y: 55 }, { x: 50, y: 60 },
          { x: 70, y: 55 }, { x: 40, y: 70 }, { x: 60, y: 65 },
        ].map((pos, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
            className="absolute w-2 h-2 rounded-full bg-white/60"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              className="absolute inset-0 rounded-full bg-white"
            />
          </motion.div>
        ))}

        {/* 北京枢纽标注 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-4"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
            <p className="text-white text-sm font-medium">北京首都国际机场</p>
            <p className="text-gray-400 text-xs">核心枢纽</p>
          </div>
        </motion.div>
      </div>

      {/* 区域航线统计 */}
      <div className="flex gap-8">
        {regions.map((region, index) => (
          <motion.div
            key={region.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
            className="text-center"
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-2 mx-auto"
              style={{ backgroundColor: `${region.color}20` }}
            >
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: region.color }} />
            </div>
            <p className="text-white font-medium">{region.name}</p>
            <p className="text-gray-400 text-sm">{region.routes}条航线</p>
          </motion.div>
        ))}
      </div>

      {/* 一带一路 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        className="mt-8 flex items-center gap-3 text-gray-400"
      >
        <div className="w-2 h-2 rounded-full bg-[#E60012]" />
        <span>"一带一路"航线</span>
        <span className="text-white font-bold">74</span>
        <span>条，覆盖</span>
        <span className="text-white font-bold">32</span>
        <span>个国家</span>
      </motion.div>
    </div>
  );
}
