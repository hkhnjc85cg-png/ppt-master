import { motion } from 'framer-motion';
import { Shield, Heart, Award, Users } from 'lucide-react';

export function BrandSlide() {
  const services = [
    { icon: Shield, title: '安全第一', desc: '始终把保证安全作为首要政治任务和头等大事' },
    { icon: Heart, title: '四心服务', desc: '放心、顺心、舒心、动心，为旅客提供优质体验' },
    { icon: Award, title: '国际品质', desc: '专业信赖、国际品质、中国风范的品牌定位' },
    { icon: Users, title: '凤凰知音', desc: '常旅客会员突破1亿人，旅客满意度88.1分' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* 左侧品牌理念 */}
      <div className="w-2/5 h-full flex flex-col justify-center px-16 bg-gradient-to-br from-[#E60012] to-[#CC0010]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-white mb-8">品牌与服务</h2>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-white/60 text-sm mb-2">品牌定位</p>
              <p className="text-2xl text-white font-medium">专业信赖 · 国际品质 · 中国风范</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-white/60 text-sm mb-2">企业使命</p>
              <p className="text-xl text-white">安全第一、四心服务、稳健发展、成就员工、履行责任</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <p className="text-white/60 text-sm mb-2">企业愿景</p>
              <p className="text-2xl text-white font-medium">全球领先的航空公司</p>
            </motion.div>
          </div>

          {/* 凤凰标志 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <svg width="80" height="80" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="phoenixGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <path
                d="M100 20 C60 40, 40 80, 50 120 C55 140, 70 160, 100 180 C130 160, 145 140, 150 120 C160 80, 140 40, 100 20 Z"
                fill="url(#phoenixGradient2)"
                opacity="0.9"
              />
              <path
                d="M100 60 C80 70, 60 90, 40 100 C60 95, 80 85, 100 80 C120 85, 140 95, 160 100 C140 90, 120 70, 100 60 Z"
                fill="url(#phoenixGradient2)"
                opacity="0.8"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* 右侧服务特色 */}
      <div className="w-3/5 h-full flex flex-col justify-center p-16">
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 mb-8"
        >
          服务特色
        </motion.h3>

        <div className="grid grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-[#E60012]/10 flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-[#E60012]" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* 星空联盟 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center gap-4 bg-gray-900 rounded-xl p-6"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 bg-white rotate-45" />
            ))}
          </div>
          <div>
            <p className="text-white font-medium">星空联盟成员</p>
            <p className="text-gray-400 text-sm">2007年加入，共享全球航空网络</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
