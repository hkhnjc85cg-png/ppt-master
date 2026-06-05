import { motion } from 'framer-motion';

export function HistorySlide() {
  const milestones = [
    { year: '1955', title: '前身成立', desc: '民航北京管理局飞行总队正式成立' },
    { year: '1988', title: '国航诞生', desc: '中国国际航空公司正式成立' },
    { year: '2002', title: '联合重组', desc: '联合中航总公司、西南航成立中航集团' },
    { year: '2004', title: '三地上市', desc: '股份制改革，在香港、伦敦、上海上市' },
    { year: '2007', title: '加入联盟', desc: '正式加入星空联盟，拓展全球网络' },
    { year: '2022', title: '冬奥合作', desc: '成为北京冬奥会官方航空合作伙伴' },
    { year: '2025', title: '机队壮大', desc: '机队规模达到964架，国产民机引进加速' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#003366] to-[#001a33] flex flex-col items-center justify-center p-16">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold text-white mb-16"
      >
        发展历程
      </motion.h2>

      {/* 时间轴 */}
      <div className="relative w-full max-w-6xl">
        {/* 时间线 */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-[#E60012] via-[#E60012] to-[#E60012] origin-left"
        />

        {/* 里程碑节点 */}
        <div className="flex justify-between">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="relative flex flex-col items-center"
              style={{ width: `${100 / milestones.length}%` }}
            >
              {/* 节点圆点 */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="w-4 h-4 rounded-full bg-[#E60012] border-4 border-white shadow-lg z-10"
              />

              {/* 年份 */}
              <div className="mt-6 text-center">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-2xl font-bold text-[#E60012] mb-2"
                >
                  {milestone.year}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="text-white font-medium mb-1"
                >
                  {milestone.title}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="text-white/60 text-xs max-w-[120px]"
                >
                  {milestone.desc}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 底部装饰 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="mt-16 text-white/40 text-sm"
      >
        七十余载风雨历程，铸就国航辉煌篇章
      </motion.div>
    </div>
  );
}
