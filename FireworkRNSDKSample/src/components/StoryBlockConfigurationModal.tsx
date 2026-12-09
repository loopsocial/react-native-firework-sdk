import { useCallback, useEffect, useState } from 'react';

import { Controller, useForm, useWatch } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  Button,
  ButtonGroup,
  CheckBox,
  Input,
  Slider,
} from 'react-native-elements';
import type {
  FeedCompleteAction,
  ShareButtonPosition,
  StoryBlockConfiguration,
  VideoPlayerCompleteAction,
  VideoPlayerLivestreamCountdownTimerTheme,
  VideoPlayerCTADelayType,
  VideoPlayerCTAWidth,
  VideoPlayerLogoConfiguration,
  VideoPlayerLogoOption,
  VideoPlayerStyle,
  ScrollDirection,
  ButtonShape,
} from 'react-native-firework-sdk';
import { PipPlacement } from 'react-native-firework-sdk';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Patterns from '../constants/Patterns';
import CommonStyles from './CommonStyles';

export interface IStoryBlockConfigurationModalProps {
  visible: boolean;
  storyBlockConfiguration?: StoryBlockConfiguration;
  defaultStoryBlockConfiguration?: StoryBlockConfiguration;
  onRequestClose?: () => void;
  onSubmit?: (configuration: StoryBlockConfiguration) => void;
}

type StoryBlockConfigurationFormData = {
  playerStyle?: number;
  videoCompleteAction?: number;
  feedCompleteAction?: number;
  livestreamCountdownTimerTheme?: number;
  showShareButton?: boolean;
  ctaBackgroundColor?: string;
  ctaTextColor?: string;
  ctaFontSize?: string;
  ctaIOSFontName?: string;
  showPlaybackButton?: boolean;
  showMuteButton?: boolean;
  ctaDelayType?: number;
  ctaDelayValue?: number;
  ctaHighlightDelayType?: number;
  ctaHighlightDelayValue?: number;
  shareBaseURL?: string;
  ctaWidth?: number;
  ctaShape?: number;
  enableCustomButtons?: boolean;
  showVideoDetailTitle?: boolean;
  hideLivestreamCountdownTimer?: boolean;
  videoPlayerLogoOption?: number;
  videoPlayerLogoEncodeID?: string;
  videoPlayerLogoIsClickable?: boolean;
  showReplayBadge?: boolean;
  additionalControlsInsetTop?: string;
  additionalControlsInsetBottom?: string;
  shouldExtendMediaOutsideSafeArea?: boolean;
  statusBarHidden?: boolean;
  statusBarStyle?: number;
  pipPlacement?: number;
  scrollDirection?: number;
  enableScrollForVertical?: boolean;
  isArrowButtonVisible?: boolean;
  isFullscreenArrowButtonVisible?: boolean;
  showMoreButton?: boolean;
  enableLivestreamRedesign?: boolean;
  shareButtonPosition?: number;
  handleAppearanceManually?: boolean;
};

const PlayStyleList: VideoPlayerStyle[] = ['full', 'fit'];
const VideoCompleteActionList: VideoPlayerCompleteAction[] = [
  'loop',
  'advanceToNext',
];

const LivestreamCountdownTimerThemeList: VideoPlayerLivestreamCountdownTimerTheme[] =
  ['dark', 'light'];

const CTADelayTypeList: VideoPlayerCTADelayType[] = ['constant', 'percentage'];
const CTAWidthList: VideoPlayerCTAWidth[] = [
  'fullWidth',
  'compact',
  'sizeToFit',
];

const CTAShapeList: ButtonShape[] = ['roundRectangle', 'oval'];

const VideoPlayerLogoOptionList: VideoPlayerLogoOption[] = [
  'disabled',
  'creator',
  'channelAggregator',
];

const StatusBarStyleList: string[] = ['light', 'dark'];

const PipPlacementList: PipPlacement[] = [
  PipPlacement.TopLeft,
  PipPlacement.TopRight,
  PipPlacement.BottomLeft,
  PipPlacement.BottomRight,
];

const FeedCompleteActionList: FeedCompleteAction[] = ['loop', 'dismiss'];

const ScrollDirectionList: ScrollDirection[] = ['horizontal', 'vertical'];
const ScrollDirectionDisplayList: string[] = ['Horizontal', 'Vertical'];

const ShareButtonPositionList: ShareButtonPosition[] = [
  'videoDetailPage',
  'playerTopArea',
];
const ShareButtonPositionDisplayList: string[] = [
  'Video Detail Page',
  'Player Top Area',
];

const StoryBlockConfigurationModal = ({
  visible,
  storyBlockConfiguration: playerConfiguration,
  defaultStoryBlockConfiguration: defaultPlayerConfiguration,
  onRequestClose,
  onSubmit,
}: IStoryBlockConfigurationModalProps) => {
  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<StoryBlockConfigurationFormData>();
  const [configurationIndex, setConfigurationIndex] = useState<number>(0);
  const [enableVideoPlayerLogoEncodeId, setEnableVideoPlayerLogoEncodeId] =
    useState<boolean>(false);
  const configurationTitles = ['Config 1', 'Config 2'];
  let ctaFontSizeErrorMessage: string | undefined;
  if (errors.ctaFontSize) {
    if (
      errors.ctaFontSize.type === 'max' ||
      errors.ctaFontSize.type === 'min'
    ) {
      ctaFontSizeErrorMessage = 'Please enter font size in [8, 30]';
    } else {
      ctaFontSizeErrorMessage = 'Please enter correct font size';
    }
  }
  const ctaDelayType = useWatch({
    control,
    name: 'ctaDelayType',
  });
  const ctaDelayValue = useWatch({
    control,
    name: 'ctaDelayValue',
  });

  const ctaHighlightDelayType = useWatch({
    control,
    name: 'ctaHighlightDelayType',
  });
  const ctaHighlightDelayValue = useWatch({
    control,
    name: 'ctaHighlightDelayValue',
  });

  const syncFormValuesFromConfiguration = useCallback(
    (configuration?: StoryBlockConfiguration) => {
      if (configuration) {
        if (configuration.playerStyle) {
          const playerStyleIndex = PlayStyleList.indexOf(
            configuration.playerStyle
          );
          if (playerStyleIndex >= 0) {
            setValue('playerStyle', playerStyleIndex);
          } else {
            setValue('playerStyle', undefined);
          }
        } else {
          setValue('playerStyle', undefined);
        }

        if (configuration.videoCompleteAction) {
          const videoCompleteActionIndex = VideoCompleteActionList.indexOf(
            configuration.videoCompleteAction
          );
          if (videoCompleteActionIndex >= 0) {
            setValue('videoCompleteAction', videoCompleteActionIndex);
          } else {
            setValue('videoCompleteAction', undefined);
          }
        } else {
          setValue('videoCompleteAction', undefined);
        }

        if (configuration.feedCompleteAction) {
          const feedCompleteActionIndex = FeedCompleteActionList.indexOf(
            configuration.feedCompleteAction
          );
          if (feedCompleteActionIndex >= 0) {
            setValue('feedCompleteAction', feedCompleteActionIndex);
          } else {
            setValue('feedCompleteAction', undefined);
          }
        } else {
          setValue('feedCompleteAction', undefined);
        }

        if (configuration.countdownTimerConfiguration) {
          const livestreamCountdownTimerIndex =
            LivestreamCountdownTimerThemeList.findIndex(
              (value, _index, _obj) => {
                return (
                  configuration.countdownTimerConfiguration?.appearance ===
                  value
                );
              }
            );
          if (livestreamCountdownTimerIndex >= 0) {
            setValue(
              'livestreamCountdownTimerTheme',
              livestreamCountdownTimerIndex
            );
          } else {
            setValue('livestreamCountdownTimerTheme', undefined);
          }
        } else {
          setValue('livestreamCountdownTimerTheme', undefined);
        }

        setValue('enableCustomButtons', !!configuration.buttonConfiguration);
        setValue('showShareButton', configuration.showShareButton);
        setValue('showPlaybackButton', configuration.showPlaybackButton);
        setValue('showMuteButton', configuration.showMuteButton);

        if (configuration.ctaDelay) {
          const typeIndex = CTADelayTypeList.indexOf(
            configuration.ctaDelay?.type ?? ''
          );
          setValue('ctaDelayType', typeIndex < 0 ? 0 : typeIndex);
          setValue('ctaDelayValue', configuration.ctaDelay.value);
        } else {
          setValue('ctaDelayType', undefined);
          setValue('ctaDelayValue', undefined);
        }

        if (configuration.ctaHighlightDelay) {
          const typeIndex = CTADelayTypeList.indexOf(
            configuration.ctaHighlightDelay?.type ?? ''
          );
          setValue('ctaHighlightDelayType', typeIndex < 0 ? 0 : typeIndex);
          setValue(
            'ctaHighlightDelayValue',
            configuration.ctaHighlightDelay.value
          );
        } else {
          setValue('ctaHighlightDelayType', undefined);
          setValue('ctaHighlightDelayValue', undefined);
        }

        setValue('shareBaseURL', configuration.shareBaseURL);
        setValue(
          'ctaBackgroundColor',
          configuration.ctaButtonStyle?.backgroundColor
        );
        setValue('ctaTextColor', configuration.ctaButtonStyle?.textColor);
        setValue(
          'ctaFontSize',
          configuration.ctaButtonStyle?.fontSize?.toString()
        );
        setValue(
          'ctaIOSFontName',
          configuration.ctaButtonStyle?.iOSFontInfo?.fontName
        );
        if (configuration.ctaButtonStyle?.shape) {
          const ctaShapeIndex = CTAShapeList.indexOf(
            configuration.ctaButtonStyle.shape
          );
          setValue('ctaShape', ctaShapeIndex >= 0 ? ctaShapeIndex : undefined);
        } else {
          setValue('ctaShape', undefined);
        }
        setValue('showVideoDetailTitle', configuration.showVideoDetailTitle);
        setValue(
          'hideLivestreamCountdownTimer',
          configuration.countdownTimerConfiguration?.isHidden
        );

        if (configuration.ctaWidth) {
          const ctaWidthIndex = CTAWidthList.indexOf(configuration.ctaWidth);
          if (ctaWidthIndex >= 0) {
            setValue('ctaWidth', ctaWidthIndex);
          } else {
            setValue('ctaWidth', undefined);
          }
        } else {
          setValue('ctaWidth', undefined);
        }

        if (configuration.videoPlayerLogoConfiguration?.option) {
          const videoPlayerLogoOptionIndex = VideoPlayerLogoOptionList.indexOf(
            configuration.videoPlayerLogoConfiguration?.option ?? 'disabled'
          );
          if (videoPlayerLogoOptionIndex >= 0) {
            setValue('videoPlayerLogoOption', videoPlayerLogoOptionIndex);
            if (videoPlayerLogoOptionIndex === 0) {
              setEnableVideoPlayerLogoEncodeId(false);
            } else {
              setEnableVideoPlayerLogoEncodeId(true);
            }
          } else {
            setValue('videoPlayerLogoOption', undefined);
          }
        } else {
          setValue('videoPlayerLogoOption', undefined);
        }

        setValue(
          'videoPlayerLogoEncodeID',
          configuration.videoPlayerLogoConfiguration?.option === 'disabled'
            ? ''
            : configuration.videoPlayerLogoConfiguration?.encodedId
        );
        setValue(
          'videoPlayerLogoIsClickable',
          configuration.videoPlayerLogoConfiguration?.isClickable ?? false
        );
        setValue(
          'showReplayBadge',
          configuration?.replayBadgeConfiguration?.isHidden === false
        );
        setValue(
          'additionalControlsInsetTop',
          configuration.additionalControlsInset?.top?.toString()
        );
        setValue(
          'additionalControlsInsetBottom',
          configuration.additionalControlsInset?.bottom?.toString()
        );
        setValue(
          'shouldExtendMediaOutsideSafeArea',
          configuration.shouldExtendMediaOutsideSafeArea
        );
        setValue('statusBarHidden', configuration.statusBarHidden);
        const statusBarStyleIndex = configuration.statusBarStyle
          ? StatusBarStyleList.indexOf(configuration.statusBarStyle)
          : -1;
        if (statusBarStyleIndex >= 0) {
          setValue('statusBarStyle', statusBarStyleIndex);
        } else {
          setValue('statusBarStyle', 0); // default style is 'light'
        }

        const pipPlacementIndex = configuration.pipPlacement
          ? PipPlacementList.indexOf(configuration.pipPlacement)
          : -1;
        if (pipPlacementIndex >= 0) {
          setValue('pipPlacement', pipPlacementIndex);
        } else {
          setValue('pipPlacement', 3); // default placement is 'bottomRight'
        }

        const scrollDirectionIndex = configuration.scrollDirection
          ? ScrollDirectionList.indexOf(configuration.scrollDirection)
          : -1;
        if (scrollDirectionIndex >= 0) {
          setValue('scrollDirection', scrollDirectionIndex);
        } else {
          setValue('scrollDirection', undefined);
        }

        setValue(
          'enableScrollForVertical',
          configuration.enableScrollForVertical
        );

        setValue('isArrowButtonVisible', configuration.isArrowButtonVisible);
        setValue(
          'isFullscreenArrowButtonVisible',
          configuration.isFullscreenArrowButtonVisible
        );

        setValue('showMoreButton', configuration.showMoreButton);
        setValue(
          'enableLivestreamRedesign',
          configuration.enableLivestreamRedesign
        );
        setValue(
          'handleAppearanceManually',
          configuration.handleAppearanceManually
        );
        if (configuration.shareButtonPosition) {
          const shareButtonPositionIndex = ShareButtonPositionList.indexOf(
            configuration.shareButtonPosition
          );
          if (shareButtonPositionIndex >= 0) {
            setValue('shareButtonPosition', shareButtonPositionIndex);
          } else {
            setValue('shareButtonPosition', 0);
          }
        } else {
          setValue('shareButtonPosition', 0);
        }
      } else {
        reset();
      }
    },
    [setValue, reset]
  );

  useEffect(() => {
    syncFormValuesFromConfiguration(playerConfiguration);
  }, [playerConfiguration, syncFormValuesFromConfiguration]);

  const onSave = (data: StoryBlockConfigurationFormData) => {
    if (onSubmit) {
      console.log('onSave PlayerConfigurationFormData', data);
      var configuration: StoryBlockConfiguration = {};
      configuration.playerStyle =
        typeof data.playerStyle === 'number'
          ? PlayStyleList[data.playerStyle]
          : undefined;
      configuration.videoCompleteAction =
        typeof data.videoCompleteAction === 'number'
          ? VideoCompleteActionList[data.videoCompleteAction]
          : undefined;
      configuration.feedCompleteAction =
        typeof data.feedCompleteAction === 'number'
          ? FeedCompleteActionList[data.feedCompleteAction]
          : undefined;
      if (
        typeof data.livestreamCountdownTimerTheme === 'number' &&
        typeof data.hideLivestreamCountdownTimer === 'boolean'
      ) {
        configuration.countdownTimerConfiguration = {
          appearance:
            LivestreamCountdownTimerThemeList[
              data.livestreamCountdownTimerTheme
            ],
          isHidden: data.hideLivestreamCountdownTimer,
        };
      }
      if (data.enableCustomButtons) {
        configuration.buttonConfiguration = {
          videoDetailButton: { imageName: 'custom_more' },
          closeButton: { imageName: 'custom_close' },
          muteButton: { imageName: 'custom_mute' },
          unmuteButton: { imageName: 'custom_unmute' },
          playButton: { imageName: 'custom_play' },
          pauseButton: { imageName: 'custom_pause' },
        };
      } else {
        configuration.buttonConfiguration = undefined;
      }
      configuration.showShareButton = data.showShareButton;
      configuration.ctaButtonStyle = {
        backgroundColor: data.ctaBackgroundColor,
        textColor: data.ctaTextColor,
        fontSize:
          typeof data.ctaFontSize === 'string' && data.ctaFontSize
            ? parseInt(data.ctaFontSize)
            : undefined,
        iOSFontInfo: {
          fontName: data.ctaIOSFontName,
          systemFontWeight: 'bold',
        },
        shape:
          typeof data.ctaShape === 'number'
            ? CTAShapeList[data.ctaShape]
            : undefined,
      };
      configuration.showPlaybackButton = data.showPlaybackButton;
      configuration.showMuteButton = data.showMuteButton;
      configuration.showVideoDetailTitle = data.showVideoDetailTitle;

      if (
        typeof data.ctaDelayType === 'number' &&
        typeof data.ctaDelayValue === 'number'
      ) {
        configuration.ctaDelay = {
          type: CTADelayTypeList[data.ctaDelayType] ?? 'constant',
          value: data.ctaDelayValue,
        };
      }

      if (
        typeof data.ctaHighlightDelayType === 'number' &&
        typeof data.ctaHighlightDelayValue === 'number'
      ) {
        configuration.ctaHighlightDelay = {
          type: CTADelayTypeList[data.ctaHighlightDelayType] ?? 'constant',
          value: data.ctaHighlightDelayValue,
        };
      }
      configuration.shareBaseURL = data.shareBaseURL;
      configuration.ctaWidth =
        typeof data.ctaWidth === 'number'
          ? CTAWidthList[data.ctaWidth]
          : undefined;
      var videoPlayerLogoConfiguration: VideoPlayerLogoConfiguration = {
        option: 'disabled',
        isClickable: data.videoPlayerLogoIsClickable,
      };
      if (typeof data.videoPlayerLogoOption === 'number') {
        if (data.videoPlayerLogoOption > 0) {
          videoPlayerLogoConfiguration = {
            option:
              VideoPlayerLogoOptionList[data.videoPlayerLogoOption] ??
              'disabled',
            encodedId: data.videoPlayerLogoEncodeID ?? '',
            isClickable: data.videoPlayerLogoIsClickable,
          };
        }
      }
      configuration.videoPlayerLogoConfiguration = videoPlayerLogoConfiguration;
      console.log('configuration', configuration);
      configuration.replayBadgeConfiguration = {
        isHidden: data.showReplayBadge === true ? false : true,
      };

      if (
        data.additionalControlsInsetTop ||
        data.additionalControlsInsetBottom
      ) {
        configuration.additionalControlsInset = {
          top: data.additionalControlsInsetTop
            ? parseFloat(data.additionalControlsInsetTop)
            : 0,
          bottom: data.additionalControlsInsetBottom
            ? parseFloat(data.additionalControlsInsetBottom)
            : 0,
        };
      }

      configuration.shouldExtendMediaOutsideSafeArea =
        data.shouldExtendMediaOutsideSafeArea;
      configuration.statusBarHidden = data.statusBarHidden;
      configuration.statusBarStyle =
        typeof data.statusBarStyle === 'number'
          ? (StatusBarStyleList[data.statusBarStyle] as any)
          : undefined;
      configuration.pipPlacement =
        typeof data.pipPlacement === 'number'
          ? PipPlacementList[data.pipPlacement]
          : undefined;

      configuration.scrollDirection =
        typeof data.scrollDirection === 'number'
          ? ScrollDirectionList[data.scrollDirection]
          : undefined;

      configuration.enableScrollForVertical = data.enableScrollForVertical;

      configuration.isArrowButtonVisible = data.isArrowButtonVisible;
      configuration.isFullscreenArrowButtonVisible =
        data.isFullscreenArrowButtonVisible;

      if (typeof data.showMoreButton === 'boolean') {
        configuration.showMoreButton = data.showMoreButton;
      }

      if (typeof data.enableLivestreamRedesign === 'boolean') {
        configuration.enableLivestreamRedesign = data.enableLivestreamRedesign;
      }

      if (typeof data.handleAppearanceManually === 'boolean') {
        configuration.handleAppearanceManually = data.handleAppearanceManually;
      }

      configuration.shareButtonPosition =
        typeof data.shareButtonPosition === 'number'
          ? ShareButtonPositionList[data.shareButtonPosition]
          : undefined;

      onSubmit(configuration);
    }
  };
  const logoEnableTap = (
    <View style={styles.formItemRow}>
      <View style={styles.formItem}>
        <Controller
          control={control}
          render={({ field: { onChange, value } }) => {
            return (
              <CheckBox
                center
                title="Logo Enabled Tap"
                checked={value}
                onPress={() => onChange(!value)}
              />
            );
          }}
          name="videoPlayerLogoIsClickable"
        />
      </View>
    </View>
  );
  const showReplayBadgeRow = (
    <View style={styles.formItemRow}>
      <View style={styles.formItem}>
        <Controller
          control={control}
          render={({ field: { onChange, value } }) => {
            return (
              <CheckBox
                center
                title="Show Replay Badge"
                checked={value}
                onPress={() => onChange(!value)}
              />
            );
          }}
          name="showReplayBadge"
        />
      </View>
    </View>
  );
  const config1 = (
    <>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>{'Player style'}</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={PlayStyleList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="playerStyle"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Text style={styles.formItemLabel}>
            {Platform.OS === 'android'
              ? 'Video complete action'
              : 'Video player complete action(full-screen)'}
          </Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={VideoCompleteActionList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="videoCompleteAction"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Text style={styles.formItemLabel}>
            {Platform.OS === 'android'
              ? 'Feed complete action'
              : 'Feed complete action(full-screen)'}
          </Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={FeedCompleteActionList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="feedCompleteAction"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Text style={styles.formItemLabel}>
            Livestream countdown timer theme
          </Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={LivestreamCountdownTimerThemeList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="livestreamCountdownTimerTheme"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title="Show share button"
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="showShareButton"
          />
        </View>
        <View style={{ ...styles.formItem }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title="Enable Custom Buttons"
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="enableCustomButtons"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Show more${'\n'}button`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="showMoreButton"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Enable livestream${'\n'}redesign`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="enableLivestreamRedesign"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>Share Button Position</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={ShareButtonPositionDisplayList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="shareButtonPosition"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Show playback${'\n'}button`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="showPlaybackButton"
          />
        </View>
        {Platform.OS === 'android' && (
          <View style={styles.formItem}>
            <Controller
              control={control}
              render={({ field: { onChange, value } }) => {
                return (
                  <CheckBox
                    center
                    title={`Show mute${'\n'}button`}
                    checked={value}
                    onPress={() => onChange(!value)}
                  />
                );
              }}
              name="showMuteButton"
            />
          </View>
        )}
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Show video${'\n'}detail title`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="showVideoDetailTitle"
          />
        </View>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Hide countdown${'\n'}timer`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="hideLivestreamCountdownTimer"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Share base URL"
                placeholder="e.g. https://example.com"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                errorMessage={
                  errors.shareBaseURL ? 'Please enter correct url' : undefined
                }
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('shareBaseURL', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="shareBaseURL"
            rules={{
              pattern: Patterns.url,
            }}
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>Player logo option</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={VideoPlayerLogoOptionList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                  if (newValue === 0) {
                    setEnableVideoPlayerLogoEncodeId(false);
                    setValue('videoPlayerLogoEncodeID', '');
                  } else {
                    setEnableVideoPlayerLogoEncodeId(true);
                  }
                }}
              />
            )}
            name="videoPlayerLogoOption"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                disabled={!enableVideoPlayerLogoEncodeId}
                label="Player logo encoded id"
                placeholder="Enter channel id"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('videoPlayerLogoEncodeID', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="videoPlayerLogoEncodeID"
          />
        </View>
      </View>
      {logoEnableTap}
      {showReplayBadgeRow}
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Extend Media${'\n'}Outside Safe Area`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="shouldExtendMediaOutsideSafeArea"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Status Bar${'\n'}Hidden`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="statusBarHidden"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>Status Bar Style</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={StatusBarStyleList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="statusBarStyle"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>
            PIP Placement (iOS only, for in-app PiP only)
          </Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <View>
                <ButtonGroup
                  buttons={['Top Left', 'Top Right']}
                  selectedIndex={value !== undefined && value < 2 ? value : -1}
                  onPress={(newValue) => {
                    onChange(newValue);
                  }}
                  containerStyle={{ marginBottom: 10 }}
                />
                <ButtonGroup
                  buttons={['Bottom Left', 'Bottom Right']}
                  selectedIndex={
                    value !== undefined && value >= 2 ? value - 2 : -1
                  }
                  onPress={(newValue) => {
                    onChange(newValue + 2);
                  }}
                />
              </View>
            )}
            name="pipPlacement"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>Scroll Direction</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={ScrollDirectionDisplayList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="scrollDirection"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Enable Scroll${'\n'}For Vertical`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="enableScrollForVertical"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Arrow Button${'\n'}Visible`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="isArrowButtonVisible"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Fullscreen Arrow${'\n'}Button Visible`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="isFullscreenArrowButtonVisible"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <CheckBox
                  center
                  title={`Handle Appearance${'\n'}Manually`}
                  checked={value}
                  onPress={() => onChange(!value)}
                />
              );
            }}
            name="handleAppearanceManually"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <Text style={styles.formItemLabel}>Additional Controls Inset</Text>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Top"
                placeholder="e.g. 10"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                keyboardType="numeric"
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('additionalControlsInsetTop', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="additionalControlsInsetTop"
          />
        </View>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Bottom"
                placeholder="e.g. 10"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                keyboardType="numeric"
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('additionalControlsInsetBottom', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="additionalControlsInsetBottom"
          />
        </View>
      </View>
    </>
  );

  const config2 = (
    <>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>CTA width</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={CTAWidthList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="ctaWidth"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>CTA shape</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={CTAShapeList}
                selectedIndex={value}
                onPress={(newValue) => {
                  onChange(newValue);
                }}
              />
            )}
            name="ctaShape"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>CTA Delay Type</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={CTADelayTypeList}
                selectedIndex={value}
                onPress={(newValue) => {
                  if (newValue === 0) {
                    setValue('ctaDelayValue', 3);
                  } else {
                    setValue('ctaDelayValue', 0.3);
                  }
                  onChange(newValue);
                }}
              />
            )}
            name="ctaDelayType"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Text style={styles.formItemLabel}>{`CTA Delay Value: ${
            ctaDelayValue?.toFixed(2) ?? 0
          }`}</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <Slider
                key={ctaDelayType?.toString() ?? 'default'}
                minimumValue={0}
                step={ctaDelayType === 0 ? 0.1 : 0.01}
                maximumValue={ctaDelayType === 0 ? 10 : 0.99}
                value={value}
                onValueChange={(newValue) => {
                  onChange(newValue);
                }}
                thumbStyle={{ width: 20, height: 20 }}
              />
            )}
            name="ctaDelayValue"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem }}>
          <Text style={styles.formItemLabel}>CTA Highlight Delay Type</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <ButtonGroup
                buttons={CTADelayTypeList}
                selectedIndex={value}
                onPress={(newValue) => {
                  if (newValue === 0) {
                    setValue('ctaHighlightDelayValue', 2);
                  } else {
                    setValue('ctaHighlightDelayValue', 0.3);
                  }
                  onChange(newValue);
                }}
              />
            )}
            name="ctaHighlightDelayType"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={styles.formItem}>
          <Text style={styles.formItemLabel}>{`CTA Highlight Delay Value: ${
            ctaHighlightDelayValue?.toFixed(2) ?? 0
          }`}</Text>
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <Slider
                key={ctaHighlightDelayType?.toString() ?? 'default'}
                minimumValue={0}
                step={ctaHighlightDelayType === 0 ? 0.1 : 0.01}
                maximumValue={ctaHighlightDelayType === 0 ? 10 : 0.99}
                value={value}
                onValueChange={(newValue) => {
                  onChange(newValue);
                }}
                thumbStyle={{ width: 20, height: 20 }}
              />
            )}
            name="ctaHighlightDelayValue"
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="CTA background color(full-screen)"
                placeholder="e.g. #c0c0c0"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                errorMessage={
                  errors.ctaBackgroundColor
                    ? 'Please enter correct color'
                    : undefined
                }
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('ctaBackgroundColor', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="ctaBackgroundColor"
            rules={{
              pattern: Patterns.hexColor,
            }}
          />
        </View>
        <View style={styles.formItem}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="CTA text color(full-screen)"
                placeholder="e.g. #000000"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                errorMessage={
                  errors.ctaTextColor ? 'Please enter correct color' : undefined
                }
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('ctaTextColor', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="ctaTextColor"
            rules={{
              pattern: Patterns.hexColor,
            }}
          />
        </View>
      </View>
      <View style={styles.formItemRow}>
        <View style={{ ...styles.formItem, flex: 0.5, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="CTA font size(full-screen)"
                placeholder="e.g. 14"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                errorMessage={ctaFontSizeErrorMessage}
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('ctaFontSize', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="ctaFontSize"
            rules={{
              pattern: Patterns.number,
              max: 30,
              min: 8,
            }}
          />
        </View>
        <View style={{ ...styles.formItem, flex: 0.5, marginRight: 10 }}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="CTA iOS font name(full-screen)"
                placeholder="e.g. Helvetica"
                onBlur={onBlur}
                onChangeText={(newValue) => onChange(newValue)}
                value={value}
                rightIcon={
                  <TouchableOpacity
                    onPress={() => {
                      setValue('ctaIOSFontName', undefined);
                    }}
                  >
                    <Ionicons name="close" size={24} />
                  </TouchableOpacity>
                }
                autoComplete={undefined}
              />
            )}
            name="ctaIOSFontName"
          />
        </View>
      </View>
    </>
  );

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        syncFormValuesFromConfiguration(playerConfiguration);
        if (onRequestClose) {
          onRequestClose();
        }
      }}
    >
      <TouchableWithoutFeedback onPress={() => {}}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          <View
            style={{
              ...CommonStyles.formContainer,
              ...styles.formContainerExtra,
            }}
          >
            <ScrollView>
              <Text style={styles.sectionTitle}>Story Block Configuration</Text>
              <ButtonGroup
                containerStyle={styles.configurationButtonGroup}
                selectedIndex={configurationIndex}
                onPress={setConfigurationIndex}
                buttons={configurationTitles}
              />
              {configurationIndex === 0 && config1}
              {configurationIndex === 1 && config2}
              <View style={{ ...CommonStyles.formItem, ...styles.buttonList }}>
                <Button
                  type="outline"
                  titleStyle={CommonStyles.mainButtonText}
                  containerStyle={{
                    ...CommonStyles.mainButtonContainer,
                    flex: 1,
                    marginRight: 20,
                  }}
                  onPress={() => {
                    syncFormValuesFromConfiguration(playerConfiguration);
                    if (onRequestClose) {
                      onRequestClose();
                    }
                  }}
                  title="Cancel"
                />
                <Button
                  buttonStyle={{ backgroundColor: 'rgba(214, 61, 57, 1)' }}
                  titleStyle={CommonStyles.mainButtonText}
                  containerStyle={{
                    ...CommonStyles.mainButtonContainer,
                    flex: 1,
                    marginRight: 20,
                  }}
                  onPress={() => {
                    syncFormValuesFromConfiguration(defaultPlayerConfiguration);
                  }}
                  title="Reset"
                />
                <Button
                  titleStyle={CommonStyles.mainButtonText}
                  containerStyle={{
                    ...CommonStyles.mainButtonContainer,
                    flex: 1,
                  }}
                  onPress={handleSubmit(onSave)}
                  title="Save"
                />
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 15,
    paddingVertical: 30,
  },
  formContainerExtra: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 30,
  },
  buttonList: {
    flexDirection: 'row',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  formItemRow: {
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  formItem: {
    flex: 1,
  },
  formItemLabel: {
    color: '#86939e',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  configurationButtonGroup: {
    marginBottom: 20,
  },
});

export default StoryBlockConfigurationModal;
