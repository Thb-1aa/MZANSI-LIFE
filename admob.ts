
export const rewardedAd = async () => {
  console.log("Rewarded Ad Watched");
  return {
    reward: 50000
  };
};

export const interstitialAd = () => {
  console.log("Interstitial Ad Triggered");
};
