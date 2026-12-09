// Must be the first import (react-native-gesture-handler requirement).
import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import FireworkSDK from 'react-native-firework-sdk';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { name as appName } from './app.json';
import App from './src/App';
import HostAppService from './src/utils/HostAppService';
import StorageKey from './src/constants/StorageKey';

AppRegistry.registerComponent(appName, () => App);

FireworkSDK.getInstance().debugLogsEnabled = true;

FireworkSDK.getInstance().adBadgeConfiguration = { badgeTextType: 'ad' };

FireworkSDK.getInstance().onSDKInit = HostAppService.getInstance().onSDKInit;

// FireworkSDK.getInstance().onVideoPlayback = (event) => {
//   const {
//     videoId,
//     videoType,
//     liveStreamStatus,
//     hashtags,
//     hasCTA,
//     ctaActionType,
//     ctaActionURL,
//   } = event.info;
//   console.log(
//     `[example] onVideoPlayback eventName: ${event.eventName} videoId: ${videoId} videoType: ${videoType} liveStreamStatus: ${liveStreamStatus} hashtags: ${JSON.stringify(hashtags)} hasCTA: ${hasCTA} ctaActionType: ${ctaActionType} ctaActionURL: ${ctaActionURL}`
//   );
// };

FireworkSDK.getInstance().onVideoFeedClick =
  HostAppService.getInstance().onVideoFeedClick;

FireworkSDK.getInstance().shopping.onShoppingCTA =
  HostAppService.getInstance().onShopNow;

// Must be set before a Player Deck renders: the deck decides whether to show
// its one-tap Add to Cart button when each card binds.
FireworkSDK.getInstance().shopping.onPlayerDeckAddToCart =
  HostAppService.getInstance().onPlayerDeckAddToCart;

FireworkSDK.getInstance().shopping.onCustomClickCartIcon =
  HostAppService.getInstance().onCustomClickCartIcon;

// Set onUpdateProductDetails based on storage preference
AsyncStorage.getItem(StorageKey.enableProductDetailsHydration).then(
  (enabled) => {
    if (enabled === 'true') {
      FireworkSDK.getInstance().shopping.onUpdateProductDetails =
        HostAppService.getInstance().onUpdateProductDetails;
    }
  }
);

FireworkSDK.getInstance().shopping.onClickProduct =
  HostAppService.getInstance().onClickProduct;

FireworkSDK.getInstance().onCustomCTAClick =
  HostAppService.getInstance().onCustomCTAClick;

FireworkSDK.getInstance().liveStream.onLiveStreamEvent =
  HostAppService.getInstance().onLiveStreamEvent;

FireworkSDK.getInstance().liveStream.onLiveStreamChatEvent =
  HostAppService.getInstance().onLiveStreamChatEvent;

FireworkSDK.getInstance().shopping.productInfoViewConfiguration = {
  ctaButton: { text: 'shopNow' },
  hydration: {
    variantsHydrationStrategy: 'merge',
  },
};
FireworkSDK.getInstance().shopping.cartIconVisible =
  HostAppService.getInstance().shouldShowCart();

// init FireworkSDK
FireworkSDK.getInstance().markInitCalled();
