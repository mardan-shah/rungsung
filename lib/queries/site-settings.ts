import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { SiteSettingsModel, type SiteSettingsDocument } from "@/lib/models/site-settings";
import type { SiteSettings } from "@/types/content";
import type { ProductImage } from "@/types/commerce";

function createImage(src: string, alt: string, positionX = 50, positionY = 50): ProductImage {
  return { src, alt, positionX, positionY };
}

function mergeImage(fallback: ProductImage, image?: Partial<ProductImage> | null): ProductImage {
  return {
    ...fallback,
    ...image,
    src: image?.src || fallback.src,
    alt: image?.alt || fallback.alt,
    positionX: image?.positionX ?? fallback.positionX ?? 50,
    positionY: image?.positionY ?? fallback.positionY ?? 50,
  };
}

export const defaultSiteSettings: SiteSettings = {
  homeHeroImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCmdHsRCvbSMIboSFLvwtfF9ISANx5An_FDxkHL9AeFZ6F-hD4O8G1Aavf_nNvsNEf9KTq6aqcZpuWgtpe8Gn5xw6oKa8Ci4sRMXc8u52slFw4VENRfcu1DEEj5DW6x9QQ4UMY4vg45s_XWK1fxcF0dyafZhsjntE2HPLqFljMwVwlxQf3V6g0M6cLKIDR3TPDkT4trh69pdV9rYkNqiA71kgorldIfI_0AbjKcX-mtoEi6yv8I39gB7jjPOS3lundU8EKtJmrR-hI",
    "Home hero image",
  ),
  homeBespokeImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBEdyAl6f9da1M3pc_MYm5f86GzPq0WnnU_iCh48t25G_dRHr3M_8_HVnkiy2xJNMh_ZcPXp8vqug0ms5T4mei8h4nHPOEtcDkFADt-EFkVpz4DWXtAZ434Jo--oaGuJm9gKuLKfPbtqVp8V1Xn13hISDb3SqsPVNe1sLdpWlvpi2dsuSnii7KoeMhDejUtdT-gEJ7AzwpU0kMFhKRz3E77IltcfqnFqs0MzEQRemwQxvHV5jZVKTlg6AVxkn8EtlF4E6iaCIHeDgU",
    "Home bespoke image",
  ),
  readyWearHeroImage: createImage("/images/ready-hero.png", "Ready-to-wear hero image"),
  readyWearEditorialImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVne5YxXI4SpN_3OG8Ezt-qte_iaL2sPPS7y0JtLYopRofF_zFgVfD58BbTarytLPpNtn_TxW05FS6c4EBJTKUjuoyg6s9_vbo5P2LxwWgPr1L0Jgetevmcg2-sbK_LiI5FncvFPYQMdQIHgqmOWp5Z61aJf9XmPGJ-PQCdDIzmudte6XaTSJDn5QnF9jUQ3xoO6AT60hi2e0BNXZ5kw38jJtxY2tuG2itMMVzjgNaFRylXoa6Nol4NyW3wmEdfIjsAt_EvPm8euk",
    "Ready-to-wear editorial image",
  ),
  customHeroImage: createImage("/images/custom-hero.png", "Custom hero image", 68, 16),
  atelierHeroImage: createImage("/images/atelier-hero.png", "Atelier hero image"),
  atelierSilksImage: createImage("/images/atelier-silk.png", "Atelier silks image"),
  atelierNeedleImage: createImage("/images/atelier-needle.png", "Atelier needle image"),
  atelierCutterImage: createImage("/images/atelier-cutter.png", "Atelier cutter image"),
  atelierEmbroidererImage: createImage("/images/atelier-embroidier.png", "Atelier embroiderer image"),
  atelierDyerImage: createImage("/images/atelier-dyer.png", "Atelier dyer image"),
  atelierMaterialsImage: createImage("/images/atelier-materials.png", "Atelier materials image"),
  atelierMobileHeroImage: createImage("/images/atelier-mobile-hero.png", "Atelier mobile hero image"),
  atelierMobileWeaverImage: createImage("/images/atelier-mobile-waver.png", "Atelier mobile weaver image"),
  atelierMobileEmbroidererImage: createImage("/images/atelier-mobile-embroiderer.png", "Atelier mobile embroiderer image"),
  galleryCrimsonImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD6X-fR-4Qvy6-Q7APvi6KOuKqWf4b_tgfssTPzGLxhIzcHyylPCn7_4lnadY5iCPVYuU-qaFQsQVhmPGS2ltxybIQLo8bEfAsuSM8xiD1Ehgg2iheFK7NaWxTw5uoHMzEbnSk7bWhe6JMypFroTX3rxRXHF_YQHK-UYVThp3H8sIUgOT6w9dwuKLj9ak49rHzRmAJGeDxlXQIIK3Gdzm3D4WKOWbVdG_G_iOT82rmKtoKKxZlibn-yolbpAk8vfLBj5kYrGehmgr4",
    "Gallery crimson image",
  ),
  galleryEmbroideryImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCR-7BGeG-OteyewHgq5hozONQ7p8tIGy8iNvxUKjgwtg9NEDO9DlPXZkGm9rjJ2fP172466PxAjIridcOXvMtgHxhsuA1I-1tGtDhU-2kBK_6nrCS603_gl721pXbic9_83VeFJ6H2LwjCgOgHndpGkXZVVt27baav8U1Y7b_G0IwPRV6zKVK4O0SwMydwC21yXvrgi_3S3NqoXYmtc68uSAJleKxk12ppY0cFWKMKxAy2WVE7EirEy6Ctpk9Ti77AfUFE0i8mrT8",
    "Gallery embroidery image",
  ),
  galleryOrganzaImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC-NwOYlm_3kQAlA5KH4KXQ00lYz9qYtCYONo2RI7BzykRAUg3irkXzTCbYN3fj1qush6ySILTeBjomUBv6Ol2aHlT0RH8uRk0ihiwIAlPM9-B0uPq9s21zaDbif1AGc10MRs0XhDvf6QRk6fx5HIdMpuZggB41LaC_DuoZB8lpBIvv2fv8OX09eZZdI8rd-EhOlT7wJdrD6fTgcROWsyHsyHzA6ry58L19jWTG34FZwk44Lex7bo-Eyw8Vkd9dyH8LNq2chX5lp4U",
    "Gallery organza image",
  ),
  galleryStoneImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCtOKSNAwkVdpzPO_a5T80FBsA8rceRNJzmKxY6ZeksC4XjneMd1zYQOJ9bvb38i62n7-p48_m6ZZ4ovOAiqMU8Tf8RUQWrU0x3jqSeI7YGcstn6xMnZhHxnoM-VIIVEHhMvPEQyEimbUTCZIcmOpKKVthP4ln71bf-VyEycNCNsvxc6RqGyzZ3I7Z7at68AxiKlvxB7Poa7Y5f1yEbn6WFkExIwq0tsSipnbNIc8yd1VlyQWS7fuyVabGILL9k3F8xaLLGvemo4JE",
    "Gallery stone image",
  ),
  contactHeroImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAMMaWRJk6HKQ1L2JHF21J9K9ONPsXw0RT4mHl7HdmXwXNIK0ZD36BehK118taaL8Qqgqc--GquQW2PNm4JoDMPwrvURPeI-Y4uOwntMn2XfEWPMt-KvZ4JWw943yOGOq0Wu7XR_gnnO6GRheCEEjDLL8ccwFvNUFAfb8LuWukHWJP7fYyzH-LR73zBqaSNthuKfHV1R_J4dAB8gQemajrSwsmtlWRfIBAZ8meoHWjIsxsyuXERrzo2O47qM55kBNfTEAG1HgMl6DY",
    "Contact hero image",
  ),
  contactFooterImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCaWqJuqFfx9JYGy4SX9Z5cCjA9RgOYSIaE3UyZiZ4m1HxVcHSmAl_4zxj8vF3sSSQalVCg2wYY6VONmmodBLDGJ4zeO0HgHcCdtQaY5uMI56A01UMAfg3PqmEOH7FBg9YXjfYCtODwp6vBbzH9HrqxIRGWVcvoaFxzo12G6VyVtYy-a3-TTCgmQPJzs5a9OvIfv8zILlc1_Z3olEVJeOqdFPtiHZqnEgx_zDq80QSk17pglYn8I5-JtWZeDCDMfn83LAF_ViDFklU",
    "Contact footer image",
  ),
  contactMobileBoutiqueImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuASeOp9V1JWrooR8lNOndjJcBgm3wIMuoWVZBOVswNQr2v1iCC7vNZV1Xjgsd85plk4qGG8FuUKGUHDBjHPC1vxkvJeOP4SdxvorR9szLdrpNFPcz3TnJw8_A64q_R4ZFhvl3EnAUecmLvkiguiKj42cKI_Bno9dfMioyLYDnyxk-yy_ZTShUgDtpqByaO245i8s8yO3fMS7Fi_V42bYUMBA8EgtKCY8DyV2AqSIWmAPpLaDzUXm1dlBrfH_pFIHzdNAU7NZeCDxwo",
    "Contact mobile boutique image",
  ),
  shippingHeroImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD3mwwNZKBRkfYMtPMeD0gGeYnEqSR-Fuvsy7_j7o15aNdLcPyPlhWQYhyLDDmF0MhVC1q-oAi8pMAMtTpn475FCcFmjX5WQla046fBA2CedsWqEH-ebKoukV9vafs4ZI-L1Z-G2Dm5fR0yQqjOpH-vKLwC37tqSiI_kKJ2JMRtfP7vWu2OltK13b2Le1MRSdllFeumqksjesuVJhRMvTm2Ky6Veg9nNk9DmkO9kvXU0QIAWh5ggN-H4VBi6TiOZJe3zlVveH1YJVA",
    "Shipping hero image",
  ),
  shippingDetailImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDbRIO36DBBt9ClwA4VOVSf2aCUNPZ0wdKrh5LM0caXxeWcn0hSBeLVl8brxuSpjH8gmqdh_7syiYIlrS8C5Pa0tI-ZWw_g5nZiIuCP8dvJG2ruTjNbFRT2ugZQEz_E6jmmIn_hkWj8SLe64tQtn8I7K8MSyfzhAEVl_zD-uH8gaDsoIV89yKRQ9BL1ba4g8d3Jmo1Rei6Y8RSBKOT23ymQyWcRqdNPj2SypYxcNhfj_4z2VOTatetcZigSNSv1Pryy5J1TyNBmIk",
    "Shipping detail image",
  ),
  shippingBackImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCuz770Y2hzLXZ0yHODssgklFQbGNrvhFBrXmWWgJ2oSBXC6D3MYl1q_aT6T2FcFKgluL79Mh8gCdqSOMjIZsE0KBxUTiVPAJAu2sVtSAseuRdGWkIIhW1UA_WxruKghIZrYtSCESUFzcHzu5RE8KR6Maz-AlS8mT5Owyvk0vL5260Ati3uo0cGXIpb-w12TBkf-RyqvfdDZXjr2FL-akynf_F5I9Sn22_LAdlcBXtUAd9rtqmKNu7Zq9wttKFmg-Jt-HLV3mZWtaM",
    "Shipping back image",
  ),
  shippingMobilePackagingImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCYs3YUcI5WJ82sT1PDv3lemq_nIG5_TNQnuw2Ygs2BzIfTYmmqAA9mosTIGHCTzoDtLZFXQJH1ZtuWHuKKyAcaGlJacoy6tcPEt4mgBx9M4zry11kgFsP2GMcnGO0UuJXFWU4WmhyJO8Vs51dNQgrWAvYnlR0wQhdrULvTNlmeKo7VGHNrY4242cpceW5X_tVmM7QtO_wDaLBb-Ewle1F_5wycrdTJavj0dStTxdUNSUl8cdw0tb0jJsLuBUNxardtjnSY-L-NXEo",
    "Shipping mobile packaging image",
  ),
  privacyDesktopImage: createImage(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCr0MX77Jdkc8UhICXeIPEMiA_cgqYIFNWPnNeV4fdpIDBTpgpKKuZC4ncmkaEwzkQZFnQDDuPOT4VivcUn2vQsdnt6-5diQWPw_K0xJ-uwm3tTzfLG1WAw_weLMzXpY541bnbPgX10b1FERm5Xv1lBjaA1FCMe8hze_f-_DiS1nwC_5iGR_Z5auYFAEYyx-pp4tY_OauufiskkIHr8oUKOMAs9uyZKvIlEG6RJvCJFIp_kMOskLCY2CTXjdSXPtj_QwIBJvW0g3Tk",
    "Privacy desktop image",
  ),
  homeFeaturedReadyCount: 3,
  readyWearDefaultCount: 12,
  customDefaultCount: 8,
  contactEmail: "contact@rungsang.com",
  contactReplyName: "Rungsang",
};

function toSiteSettings(document: SiteSettingsDocument): SiteSettings {
  return {
    homeHeroImage: mergeImage(defaultSiteSettings.homeHeroImage, document.homeHeroImage),
    homeBespokeImage: mergeImage(defaultSiteSettings.homeBespokeImage, document.homeBespokeImage),
    readyWearHeroImage: mergeImage(defaultSiteSettings.readyWearHeroImage, document.readyWearHeroImage),
    readyWearEditorialImage: mergeImage(defaultSiteSettings.readyWearEditorialImage, document.readyWearEditorialImage),
    customHeroImage: mergeImage(defaultSiteSettings.customHeroImage, document.customHeroImage),
    atelierHeroImage: mergeImage(defaultSiteSettings.atelierHeroImage, document.atelierHeroImage),
    atelierSilksImage: mergeImage(defaultSiteSettings.atelierSilksImage, document.atelierSilksImage),
    atelierNeedleImage: mergeImage(defaultSiteSettings.atelierNeedleImage, document.atelierNeedleImage),
    atelierCutterImage: mergeImage(defaultSiteSettings.atelierCutterImage, document.atelierCutterImage),
    atelierEmbroidererImage: mergeImage(defaultSiteSettings.atelierEmbroidererImage, document.atelierEmbroidererImage),
    atelierDyerImage: mergeImage(defaultSiteSettings.atelierDyerImage, document.atelierDyerImage),
    atelierMaterialsImage: mergeImage(defaultSiteSettings.atelierMaterialsImage, document.atelierMaterialsImage),
    atelierMobileHeroImage: mergeImage(defaultSiteSettings.atelierMobileHeroImage, document.atelierMobileHeroImage),
    atelierMobileWeaverImage: mergeImage(defaultSiteSettings.atelierMobileWeaverImage, document.atelierMobileWeaverImage),
    atelierMobileEmbroidererImage: mergeImage(defaultSiteSettings.atelierMobileEmbroidererImage, document.atelierMobileEmbroidererImage),
    galleryCrimsonImage: mergeImage(defaultSiteSettings.galleryCrimsonImage, document.galleryCrimsonImage),
    galleryEmbroideryImage: mergeImage(defaultSiteSettings.galleryEmbroideryImage, document.galleryEmbroideryImage),
    galleryOrganzaImage: mergeImage(defaultSiteSettings.galleryOrganzaImage, document.galleryOrganzaImage),
    galleryStoneImage: mergeImage(defaultSiteSettings.galleryStoneImage, document.galleryStoneImage),
    contactHeroImage: mergeImage(defaultSiteSettings.contactHeroImage, document.contactHeroImage),
    contactFooterImage: mergeImage(defaultSiteSettings.contactFooterImage, document.contactFooterImage),
    contactMobileBoutiqueImage: mergeImage(defaultSiteSettings.contactMobileBoutiqueImage, document.contactMobileBoutiqueImage),
    shippingHeroImage: mergeImage(defaultSiteSettings.shippingHeroImage, document.shippingHeroImage),
    shippingDetailImage: mergeImage(defaultSiteSettings.shippingDetailImage, document.shippingDetailImage),
    shippingBackImage: mergeImage(defaultSiteSettings.shippingBackImage, document.shippingBackImage),
    shippingMobilePackagingImage: mergeImage(defaultSiteSettings.shippingMobilePackagingImage, document.shippingMobilePackagingImage),
    privacyDesktopImage: mergeImage(defaultSiteSettings.privacyDesktopImage, document.privacyDesktopImage),
    homeFeaturedReadyCount: document.homeFeaturedReadyCount ?? defaultSiteSettings.homeFeaturedReadyCount,
    readyWearDefaultCount: document.readyWearDefaultCount ?? defaultSiteSettings.readyWearDefaultCount,
    customDefaultCount: document.customDefaultCount ?? defaultSiteSettings.customDefaultCount,
    contactEmail: document.contactEmail ?? defaultSiteSettings.contactEmail,
    contactReplyName: document.contactReplyName ?? defaultSiteSettings.contactReplyName,
  };
}

export async function getSiteSettings() {
  if (!env.mongodbUri) {
    return defaultSiteSettings;
  }

  try {
    await connectToDatabase();
    const settings = await SiteSettingsModel.findOne({ key: "site" }).lean<SiteSettingsDocument | null>();

    return settings ? toSiteSettings(settings) : defaultSiteSettings;
  } catch {
    return defaultSiteSettings;
  }
}
