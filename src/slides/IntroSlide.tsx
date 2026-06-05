import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// 数字滚动动画组件
function AnimatedNumber({ value, duration = 2000 }: { value: number; duration?: number }) {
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

  return <span>{displayValue.toLocaleString()}</span>;
}

export function IntroSlide() {
  const stats = [
    { label: '机队规模', value: 964, unit: '架' },
    { label: '覆盖国家', value: 190, unit: '+' },
    { label: '目的地', value: 1100, unit: '+' },
    { label: '机队平均机龄', value: 10.36, unit: '年' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* 左侧内容 */}
      <div className="w-1/2 h-full flex flex-col justify-center px-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1 bg-[#E60012] text-white text-sm font-medium rounded-full mb-6">
            中国唯一载旗航空公司
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl font-bold text-gray-900 mb-6"
        >
          中国国际航空公司
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-600 mb-8 leading-relaxed"
        >
          成立于1988年，总部位于北京，是中国唯一载国旗飞行的民用航空公司。
          2007年加入星空联盟，成为全球航空网络的重要成员。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-3"
        >
          {[
            '北京2008年奥运会官方航空合作伙伴',
            '北京2022年冬奥会官方航空合作伙伴',
            '在香港、伦敦、上海三地上市',
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#E60012]" />
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 右侧数据卡片 */}
      <div className="w-1/2 h-full flex items-center justify-center p-12">
        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-[#E60012]">
                  <AnimatedNumber value={stat.value} />
                </span>
                <span className="text-xl text-gray-600">{stat.unit}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
