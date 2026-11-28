'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ReferalsMModal } from '@/components/shared/modals/ReferrralsModal/ReferrralsModal';
import { TradeModal } from '@/components/shared/modals/Trade-modal/Trade-modal';
import { ProfileActionsCard } from '@/components/profile/ProfileActionsCard';
import { ProfileUserCard } from '@/components/profile/ProfileUserCard';
import { ReferralStatusCard } from '@/components/profile/ReferralStatusCard';
import { SubscriptionCard } from '@/components/profile/SubscriptionCard';
import { TradeHistoryCard } from '@/components/profile/TradeHistoryCard';

export default function Profile() {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isReferralsModalOpen, setIsReferralsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const cardAnimation = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <motion.main
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.1,
            },
          },
        }}
        className="px-3 sm:px-5 lg:px-[30px] mt-6 sm:mt-[60px] pb-10"
      >
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(260px,1fr)_minmax(0,2fr)_210px] gap-4 sm:gap-[30px] mb-4 sm:mb-[30px]">
          <motion.div variants={cardAnimation}>
            <ProfileUserCard />
          </motion.div>
          <motion.div variants={cardAnimation}>
            <TradeHistoryCard onOpen={() => setIsTradeModalOpen(true)} />
          </motion.div>
          <motion.div variants={cardAnimation}>
            <SubscriptionCard />
          </motion.div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] gap-4 sm:gap-[30px]">
          <motion.div variants={cardAnimation}>
            <ReferralStatusCard onOpen={() => setIsReferralsModalOpen(true)} />
          </motion.div>
          <motion.div variants={cardAnimation}>
            <ProfileActionsCard />
          </motion.div>
        </div>
      </motion.main>
      <TradeModal isOpen={isTradeModalOpen} onClose={() => setIsTradeModalOpen(false)} />
      <ReferalsMModal
        isOpen={isReferralsModalOpen}
        onClose={() => setIsReferralsModalOpen(false)}
      />
    </>
  );
}
