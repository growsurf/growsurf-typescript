// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';
import * as ParticipantAPI from './participant';

/**
 * Campaign options (`CampaignOptions`) configuration operations — the dashboard
 * Program Editor's **Options** tab.
 */
export class Options extends APIResource {
  /**
   * Retrieves a program's options — the same surface as the dashboard Program Editor's
   * **Options** tab. Includes the attribution model, reward/fraud approval, anti-fraud
   * lists + toggles, referral cookie/credit windows, reCAPTCHA, affiliate enrollment +
   * application review, payout threshold + tax settings (affiliate only),
   * notification-email settings, and the program's languages. `fraud.recaptcha.secretKey`
   * is never returned.
   *
   * @example
   * ```ts
   * const option = await client.campaign.options.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<CampaignOptions> {
    return this._client.get(path`/campaign/${id}/options`, options);
  }

  /**
   * Updates a program's options. Only the fields you send are changed. Some fields
   * are program-type specific (`requireManualRewardApproval`/`autoFulfillRewards` are
   * referral-only; `affiliateApplicationMode`/`affiliateReapplicationPolicy` and
   * `payoutThreshold`/`taxDocumentation` are affiliate-only, and affiliate programs
   * require `requireParticipantAuth: true`). `fraud.recaptcha.secretKey` is
   * write-only. `referralCreditWindowDays: null` means "never expires". Turning on
   * `languages.additionalLanguages` returns `403` if your account does not include
   * additional languages. While any are on, every `languages` change, including
   * turning them off, returns the same `403`.
   * Changes to participant email content are checked before saving. Rejected content
   * returns `400` and is not saved. A concurrent edit can return `409`; reload the
   * program before retrying.
   *
   * @example
   * ```ts
   * const option = await client.campaign.options.update('id', {});
   * ```
   */
  update(id: string, body: OptionUpdateParams, options?: RequestOptions): APIPromise<CampaignOptions> {
    return this._client.patch(path`/campaign/${id}/options`, { body, ...options });
  }
}

/**
 * A program's options (dashboard Program Editor **Options** tab): approval,
 * anti-fraud, attribution, referral windows, reCAPTCHA, affiliate enrollment +
 * application review, payout/tax, notification-email settings, and program
 * languages. Known fields are typed, and the object stays open so newer API fields
 * remain usable.
 */
export interface CampaignOptions {
  affiliateApplicationMode?: 'OPEN_ENROLLMENT' | 'MANUAL_REVIEW' | 'AUTO_APPROVE';
  affiliateReapplicationPolicy?: 'AFTER_COOLDOWN' | 'DISABLED';
  affiliateReapplicationCooldownDays?: number;
  affiliateApplicationReviewEstimateBusinessDays?: number | null;
  requireManualRewardApproval?: boolean;
  autoFulfillRewards?: boolean;
  requireManualFraudApproval?: boolean;
  autoBlockFraud?: boolean;
  requireParticipantAuth?: boolean;
  enforceGdprCompliance?: boolean;
  blockPaidAdsTraffic?: boolean;
  /** The server-verified visit that receives conversion credit. Defaults to `LAST_CLICK`. */
  attributionModel?: 'LAST_CLICK' | 'FIRST_CLICK';
  referralCookieWindowDays?: 1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | 400;
  referralCreditWindowDays?: 1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | null;
  payoutThreshold?: number | null;
  /** US state restrictions. The states the program is not available in. */
  compliance?: CampaignOptionsCompliance;
  fraud?: CampaignOptionsFraud;
  taxDocumentation?: CampaignOptionsTaxDocumentation;
  notificationEmails?: CampaignOptionsNotificationEmails;
  /**
   * The languages your program runs in, and whether the language picker shows flags.
   */
  languages?: CampaignOptionsLanguages;
  [key: string]: unknown;
}

export interface CampaignOptionsRecaptcha {
  isEnabled?: boolean;
  siteKey?: string | null;
}

export interface CampaignOptionsFraud {
  blockedEmails?: string[];
  blockedIps?: string[];
  blockedCountries?: string[];
  allowedEmails?: string[];
  allowedIps?: string[];
  allowedCountries?: string[];
  blockBurnerEmails?: boolean;
  blockDataCenterIps?: boolean;
  blockHighRiskReferrers?: boolean;
  autoBlockHighRiskIps?: boolean;
  maxSignupsPerIp2Min?: number;
  maxSignupsPerIp10Min?: number;
  recaptcha?: CampaignOptionsRecaptcha;
}

/**
 * US state restrictions for the program.
 */
export interface CampaignOptionsCompliance {
  /**
   * US states the program is not available in, as two-letter codes such as `FL`. Only the 50
   * states are accepted (no DC or territories). Codes are case-insensitive and stored in
   * uppercase; an unknown code is rejected with `400`. Replaces the whole list. Send an empty
   * array to make the program available in every state. A signup from a listed state is refused
   * with `STATE_RESTRICTED`. The Terms and FAQ get a plain line naming these states; the API
   * updates that line when the list changes, and leaves a line you have edited.
   */
  blockedUsStates?: string[];
}

export interface CampaignOptionsTaxDocumentation {
  companyName?: string | null;
  vatNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  collectAffiliateVat?: boolean;
}

export interface CampaignOptionsNotificationEvents {
  PARTICIPANT_REACHED_A_GOAL?: boolean;
  NEW_PARTICIPANT_ADDED_NON_REFERRED?: boolean;
  NEW_PARTICIPANT_ADDED_REFERRED?: boolean;
  CAMPAIGN_ENDED?: boolean;
  WEEKLY_PERFORMANCE_REPORT?: boolean;
  MONTHLY_PERFORMANCE_REPORT?: boolean;
  /**
   * Referral programs only. Send recipients an email on the first of each month when
   * manual rewards are unsent or need approval. No email is sent when there is nothing
   * to do.
   */
  MONTHLY_REWARD_REMINDER?: boolean;
  /**
   * Referral programs only. Send recipients an email each Monday when manual rewards
   * are unsent or need approval. No email is sent when there is nothing to do.
   */
  WEEKLY_REWARD_REMINDER?: boolean;
  NEW_COMMISSION_ADDED?: boolean;
  COMMISSION_ADJUSTED?: boolean;
  NEW_PAYOUT_ISSUED?: boolean;
  AFFILIATE_BATCH_PAYOUT_COMPLETED?: boolean;
  MONTHLY_PAYOUT_REMINDER?: boolean;
  AFFILIATE_APPLICATIONS_PENDING_REVIEW?: boolean;
}

export interface CampaignOptionsNotificationEmails {
  recipients?: string[];
  events?: CampaignOptionsNotificationEvents;
}

/**
 * The languages your program runs in (Options > Languages in the dashboard).
 * Participants see the program in their language, and their emails follow it.
 */
export interface CampaignOptionsLanguages {
  /**
   * The language you write the program in. Participants see it when their language
   * isn't one of the program's languages, and for any text you haven't translated.
   * Defaults to `en`.
   */
  baseLanguage?: ParticipantAPI.Language;
  /**
   * Other languages participants can see, besides `baseLanguage`. Send the full list;
   * send `[]` to turn them all off. Translations are managed in the dashboard and are
   * kept when you remove a language.
   */
  additionalLanguages?: ParticipantAPI.Language[];
  /**
   * Shows a flag next to each language name in the language picker participants use.
   * New programs start with `false`.
   */
  showFlags?: boolean;

  /**
   * The flag shown next to each language name when `showFlags` is on, keyed by language code
   * (for example `{ en: 'GB' }`). Only languages with more than one flag to choose from are
   * listed. Values are ISO 3166 country codes; `ES-CT` is Catalonia. Send `null` for a language
   * to go back to its default flag.
   */
  flagCountries?: { [language: string]: string | null };

  /**
   * Read-only. When `baseLanguage` is not `en`, how much of the program's text in the Program
   * Editor is not in the base language yet. GrowSurf translates its own default text for you.
   * Text you wrote stays as you wrote it until you translate it from Options > Languages in the
   * dashboard. `null` when `baseLanguage` is `en`, or when your account does not include
   * additional languages. It is ignored in updates.
   */
  readonly baseLanguageTranslation?: CampaignOptionsBaseLanguageTranslation | null;
}

export interface CampaignOptionsBaseLanguageTranslation {
  /**
   * How many texts have no current translation in the base language. This includes default text
   * GrowSurf is still translating, so it can stay high for a few minutes after you change
   * `baseLanguage`.
   */
  untranslated: number;
  /**
   * How many texts the Program Editor holds for this program.
   */
  total: number;
}

export interface CampaignOptionsRecaptchaUpdate extends CampaignOptionsRecaptcha {
  /** Write-only reCAPTCHA secret. */
  secretKey?: string | null;
}

export interface CampaignOptionsFraudUpdate extends CampaignOptionsFraud {
  recaptcha?: CampaignOptionsRecaptchaUpdate;
}

/**
 * A partial `CampaignOptions` — only the fields you send are changed. Known fields
 * are typed, and the object stays open for newer API fields.
 */
export interface OptionUpdateParams extends CampaignOptions {
  fraud?: CampaignOptionsFraudUpdate;
}

export declare namespace Options {
  export {
    type CampaignOptions as CampaignOptions,
    type CampaignOptionsBaseLanguageTranslation as CampaignOptionsBaseLanguageTranslation,
    type CampaignOptionsCompliance as CampaignOptionsCompliance,
    type CampaignOptionsFraud as CampaignOptionsFraud,
    type CampaignOptionsFraudUpdate as CampaignOptionsFraudUpdate,
    type CampaignOptionsLanguages as CampaignOptionsLanguages,
    type CampaignOptionsNotificationEmails as CampaignOptionsNotificationEmails,
    type CampaignOptionsNotificationEvents as CampaignOptionsNotificationEvents,
    type CampaignOptionsRecaptcha as CampaignOptionsRecaptcha,
    type CampaignOptionsRecaptchaUpdate as CampaignOptionsRecaptchaUpdate,
    type CampaignOptionsTaxDocumentation as CampaignOptionsTaxDocumentation,
    type OptionUpdateParams as OptionUpdateParams,
  };
}
