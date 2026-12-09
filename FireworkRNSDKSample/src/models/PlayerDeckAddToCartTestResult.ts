/**
 * How the example app answers Player Deck one-tap Add to Cart requests.
 *
 * Products in the test feeds are not always linked to the Shopify test store,
 * so QA can bypass Shopify and force the result the host reports back to the
 * SDK. This only affects the example app; the SDK still decides whether to
 * show the button from the deck configuration and the product's own
 * addability.
 *
 * - `shopify`: look the product up in the Shopify test store and add the
 *   matching variant to the local cart. Fails when it is not in the store.
 * - `success`: skip Shopify, add the requested unit to the local cart and
 *   report success.
 * - `failure`: skip Shopify and report failure.
 * - `noResponse`: never answer. The SDK's own watchdog restores the button
 *   after 10 s without showing a result.
 */
export type PlayerDeckAddToCartTestResult =
  | 'shopify'
  | 'success'
  | 'failure'
  | 'noResponse';

export const PlayerDeckAddToCartTestResultLabels: Record<
  PlayerDeckAddToCartTestResult,
  string
> = {
  shopify: 'Shopify',
  success: 'Always Success',
  failure: 'Always Failure',
  noResponse: 'No Response',
};

/** Whether this mode answers after the configured simulated delay. */
export const playerDeckAddToCartTestResultUsesDelay = (
  result: PlayerDeckAddToCartTestResult
) => result === 'success' || result === 'failure';
