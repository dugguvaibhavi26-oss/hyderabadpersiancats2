
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com","https://extensions.shopifycdn.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.iRHCMwIP.js","/cdn/shopifycloud/checkout-web/assets/c1/app.Bt0K43_l.js","/cdn/shopifycloud/checkout-web/assets/c1/esnext-vendor.BZ4h29cP.js","/cdn/shopifycloud/checkout-web/assets/c1/context-browser.DifShBCa.js","/cdn/shopifycloud/checkout-web/assets/c1/types-UnauthenticatedErrorModalPayload.CcHhHlpw.js","/cdn/shopifycloud/checkout-web/assets/c1/proposal-delegated-payment-instrument.BhV4ogmF.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-shop-discount-offer.BoCz7tr4.js","/cdn/shopifycloud/checkout-web/assets/c1/consent-manager-shared.ljucLmN3.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayCheckoutGqlVersion.CKUVSlEp.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-PaymentSessionMutation.C2PaBhuQ.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-ShopPayCheckoutSessionQuery.DRwqvqBQ.js","/cdn/shopifycloud/checkout-web/assets/c1/utils-getCommonShopPayExternalTelemetryAttributes.DxPf_OKH.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-UserPrivacySettingsSetMutation.ChfNbWk0.js","/cdn/shopifycloud/checkout-web/assets/c1/extensions-rpc.DJb2ISSJ.js","/cdn/shopifycloud/checkout-web/assets/c1/hydrate.CV2vuZx3.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en.BjdQYfIZ.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.Bdw12-Fl.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useWalletsTimeout.C7fYsz8p.js","/cdn/shopifycloud/checkout-web/assets/c1/remember-me-hooks.BIFceLkn.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUnauthenticatedErrorModal.Vdt8nhUU.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShowCreateMoreAccountsGdprTreatment._kOAsI-l.js","/cdn/shopifycloud/checkout-web/assets/c1/OffsitePaymentFailed.CzmnW83i.js","/cdn/shopifycloud/checkout-web/assets/c1/CalloutHeader.CfD9mtTA.js","/cdn/shopifycloud/checkout-web/assets/c1/SplitDeliveryMerchandiseContainer.CRszRmOR.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useCheckoutProtocolDarkTheme.C_6rB4n2.js","/cdn/shopifycloud/checkout-web/assets/c1/ChangeCompanyLocationLink.DSZh4D7R.js","/cdn/shopifycloud/checkout-web/assets/c1/WalletsSandbox-WalletSandbox.CNse-iZ5.js","/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressForm.Cibj4Y4d.js","/cdn/shopifycloud/checkout-web/assets/c1/PhoneField.Cd3sjkB4.js","/cdn/shopifycloud/checkout-web/assets/c1/images-flag-icon.C_eXYJRt.js","/cdn/shopifycloud/checkout-web/assets/c1/translations-helpers.DV9cHkhh.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePostPurchase.CPmVOc-P.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useSuppressShopPayModalOnLoad.snXYsw83.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useCanChangeCompanyLocation.Dm8R71NE.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useForceShopPayUrl.dzqiWI6n.js","/cdn/shopifycloud/checkout-web/assets/c1/GooglePayButton-index.DywAE878.js","/cdn/shopifycloud/checkout-web/assets/c1/PendingShipping.igO0HJDv.js","/cdn/shopifycloud/checkout-web/assets/c1/CompactChoiceList.BFV753BV.js","/cdn/shopifycloud/checkout-web/assets/c1/AutocompleteField-hooks.DfnWrXyf.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.BQx7nfyX.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayPaymentRequiredMethod.BJeFfMYU.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUpdateCheckoutAddress.Bb3byhpM.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useGeneralPaymentErrorMessage.8jNDyP9B.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentLine.alz7xho_.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentIcon.BbJgWsBt.js","/cdn/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName.DeA8OBi-.js","/cdn/shopifycloud/checkout-web/assets/c1/billing-address-hooks.CL3i61j7.js","/cdn/shopifycloud/checkout-web/assets/c1/WalletLogo.DPGkbo0o.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShowShopPayOptin.CqS8zSsO.js","/cdn/shopifycloud/checkout-web/assets/c1/Section.D0VS6fEb.js","/cdn/shopifycloud/checkout-web/assets/c1/MobileOrderSummary.DKgxAXLe.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useOnePageFormSubmit.CshHN6iT.js","/cdn/shopifycloud/checkout-web/assets/c1/PayPalOverCaptureInfoBanner.QZUkfxZS.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-get-negotiation-input.x1MbTGBp.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopCashCheckoutEligibility.DzRZkN_L.js","/cdn/shopifycloud/checkout-web/assets/c1/redemption-constants.Cu2A-vp8.js","/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressSelector.B1r2H1na.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentErrorBanner.D6tQDCZi.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblems-StockProblemsLineItemList.877FVMOA.js","/cdn/shopifycloud/checkout-web/assets/c1/DutyOptions.BQRPcY3S.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.BfmBUqB5.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.DsNPlONa.js","/cdn/shopifycloud/checkout-web/assets/c1/extension-targets-shipping-options.CjOdmRIy.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.DUKH7fCO.js","/cdn/shopifycloud/checkout-web/assets/c1/EstimatedDeliveryContent.CekzIY3K.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingMethodSelector.sA_BzKc8.js","/cdn/shopifycloud/checkout-web/assets/c1/TextArea.CyelBO2Y.js","/cdn/shopifycloud/checkout-web/assets/c1/SubscriptionPriceBreakdown.Co1sFDAj.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePaypalRowEffects.Cq52BFu5.js","/cdn/shopifycloud/checkout-web/assets/c1/Switch.q0Drxy5r.js","/cdn/shopifycloud/checkout-web/assets/c1/Middot.CY7Blxkf.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingGroupsSummaryLine.CMdK7Xz6.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-publishMessage.Da95Ytew.js","/cdn/shopifycloud/checkout-web/assets/c1/component-RuntimeExtension.L3lyPjPE.js","/cdn/shopifycloud/checkout-web/assets/c1/AnnouncementRuntimeExtensions.TAfSFW81.js","/cdn/shopifycloud/checkout-web/assets/c1/QRCode.D_wIwDMu.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-dates.CRC1Oo0z.js","/cdn/shopifycloud/checkout-web/assets/c1/NumberField.B7-hrs_5.js","/cdn/shopifycloud/checkout-web/assets/c1/Extensions-ExtensionSkeletonTimer.C-dZxYUz.js","/cdn/shopifycloud/checkout-web/assets/c1/dist-v4.EwEgHOG0.js","/cdn/shopifycloud/checkout-web/assets/c1/ExtensionsInner.5bfvRAOE.js","/cdn/shopifycloud/checkout-web/assets/c1/sandbox.DkO8L5dF.worker.js","/cdn/shopifycloud/checkout-web/assets/c1/sandbox-2025-07.CivPyZjb.worker.js","https://extensions.shopifycdn.com/shopifycloud/checkout-web/assets/c1/polyfills-entry-modern.B5oIVJQI.worker.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CMvjny27.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/UnauthenticatedErrorModalPayload.PQOzdEj1.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ButtonWithRegisterWebPixel.CCJ_qD0b.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.CQM_ODoE.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/SplitDeliveryMerchandiseContainer.D_EbuoqI.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/LocalizationExtensionField.DugS7mXw.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/MobileOrderSummary.CqVkJv9Z.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useOnePageFormSubmit.CtCAWdWo.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/WalletLogo.CIy8uDiZ.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useSuppressShopPayModalOnLoad.D-V2RVyM.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ChangeCompanyLocationLink.uqpm88mq.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/CompactChoiceList.BEvzDDvy.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/Section.CU18S7Ap.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PaymentLine.7870thps.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PaymentIcon.CLVwzp6i.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/DutyOptions.LcqrKXE1.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPayButtonClassName.BrcQzLuH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/Switch.Dq_6Ius6.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/BillingAddressForm.Dj0n4Opx.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PhoneField.DN6CUyst.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/Middot.D7Ujmshx.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/EstimatedDeliveryContent.Dl_bEC_c.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PayPalOverCaptureInfoBanner.CuS5ve3d.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/usePostPurchase.uv-X4L1-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/CalloutHeader.BxwwfmsJ.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/WalletSandbox.CnR7qNLY.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShippingMethodSelector.B0hio2RO.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/SubscriptionPriceBreakdown.vTcdVGq4.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.D6OuIVjc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/RuntimeExtension.DWkDBM73.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/AnnouncementRuntimeExtensions.D-e_Kz0B.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/QRCode.BZ_m5G5a.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/NumberField.CRpcZnVJ.css"];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/rubik/rubik_n4.c2fb67c90aa34ecf8da34fc1da937ee9c0c27942.woff2?h1=aGVhZHN1cGZvcnRhaWxzLmNvbQ&hmac=cac5f289b32d650db0b6159a70fe6460a6e06e778da2946c6e782bf1e2ccd07c","https://fonts.shopifycdn.com/rubik/rubik_n7.9ddb1ff19ac4667369e1c444a6663062e115e651.woff2?h1=aGVhZHN1cGZvcnRhaWxzLmNvbQ&hmac=3919c6a361cd67f084e26e6d1490546312f337dbbf71cb3302689c0ab90b904f"];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0086/0795/7054/files/logo_change_2_x320.png?v=1722841557"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  