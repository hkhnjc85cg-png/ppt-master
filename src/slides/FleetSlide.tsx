import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function AnimatedCounter({ value, duration = 2000, suffix = '' }: { value: number; duration?: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setDisplayValue(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}{suffix}</span>;
}

export function FleetSlide() {
  const fleetData = [
    { type: '空客A320系列', count: 224, color: '#3B82F6' },
    { type: '空客A330系列', count: 43, color: '#60A5FA' },
    { type: '空客A350', count: 28, color: '#93C5FD' },
    { type: '波音B737系列', count: 140, color: '#10B981' },
    { type: '波音B747', count: 7, color: '#34D399' },
    { type: '波音B777', count: 28, color: '#6EE7B7' },
    { type: '波音B787', count: 14, color: '#A7F3D0' },
    { type: '国产ARJ21', count: 35, color: '#E60012' },
    { type: '国产C919', count: 11, color: '#FF4D4D' },
  ];

  const totalFleet = fleetData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      {/* 左侧大数字展示 */}
      <div className="w-2/5 h-full flex flex-col justify-center items-center p-12">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 text-xl mb-4"
        >
          机队总规模
        </motion.p>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <span className="text-9xl font-bold text-white">
            <AnimatedCounter value={964} />
          </span>
          <span className="text-4xl text-gray-400 ml-2">架</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-gray-500 mt-4"
        >
          含控股公司
        </motion.p>

        {/* 国产民机亮点 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 bg-[#E60012]/10 border border-[#E60012]/30 rounded-xl p-6"
        >
          <p className="text-[#E60012] font-medium mb-2">国产民机引进</p>
          <div className="flex gap-8">
            <div>
              <p className="text-3xl font-bold text-white">35</p>
              <p className="text-gray-400 text-sm">ARJ21</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">11</p>
              <p className="text-gray-400 text-sm">C919</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 右侧机队构成 */}
      <div className="w-3/5 h-full flex flex-col justify-center p-12">
        <motion.h2
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-white mb-8"
        >
          机队构成
        </motion.h2>

        <div className="space-y-3">
          {fleetData.map((item, index) => (
            <motion.div
              key={item.type}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
              className="flex items-center gap-4"
            >
              <div className="w-32 text-gray-300 text-sm">{item.type}</div>
              <div className="flex-1 h-8 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.count / totalFleet) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <div className="w-16 text-right text-white font-medium">{item.count}</div>
            </motion.div>
          ))}
        </div>

        {/* 平均机龄 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 flex items-center gap-4"
        >
          <div className="w-3 h-3 rounded-full bg-[#E60012]" />
          <span className="text-gray-400">平均机龄</span>
          <span className="text-2xl font-bold text-white">10.36</span>
          <span className="text-gray-400">年</span>
        </motion.div>
      </div>
    </div>
  );
}
