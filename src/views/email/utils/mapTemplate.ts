import { notification } from "antd";
import { getTemplateData } from "./getTemplateData";
import { AnnouncementSidebarKey } from "../../annoucement/pages/Article/constants";
import { mapTemplateNewListings } from "./mapTemplateNewListings";
import { mapTemplateDelistings } from "./mapTemplateDelistings";
import { DelistingContent, MaintenanceContent, NewListingContent } from "../../annoucement/pages/Article/types";
import { mapTemplateMaintenance } from "./mapTemplateMaintenance";

export const mapNewLisingTemplate = (category: AnnouncementSidebarKey, contentState:NewListingContent) => {
    const enTemplateData = getTemplateData(category, 'en');
    const koTemplateData = getTemplateData(category, 'ko');
    const zhTemplateData = getTemplateData(category, 'zh');
  
    if (!enTemplateData || !koTemplateData || !zhTemplateData) {
      notification.error({ message: 'Template data not found' });
      return [];
    }
  
    const enTemplate = mapTemplateNewListings(enTemplateData.headline, enTemplateData.body, contentState);
    const koTemplate = mapTemplateNewListings(koTemplateData.headline, koTemplateData.body, contentState);
    const zhTemplate = mapTemplateNewListings(zhTemplateData.headline, zhTemplateData.body, contentState);
  
    return [
      {
        body: enTemplate.body,
        description: '',
        headline: enTemplate.header,
        language: 'en',
      },
      {
        body: koTemplate.body,
        description: '',
        headline: koTemplate.header,
        language: 'ko',
      },
      {
        body: zhTemplate.body,
        description: '',
        headline: zhTemplate.header,
        language: 'zh',
      },
    ];
};

export const mapDelistingTemplate = (category: AnnouncementSidebarKey, contentState: DelistingContent) => {
  const languages = ['en', 'ko', 'zh'];
  const templates = languages.map(lang => {
    const templateData = getTemplateData(category, lang);
    if (!templateData) {
      notification.error({ message: `Template data not found for language: ${lang}` });
      return null;
    }
    return {
      body: mapTemplateDelistings(templateData.headline, templateData.body, contentState).body,
      description: '',
      headline: mapTemplateDelistings(templateData.headline, templateData.body, contentState).header,
      language: lang,
    };
  });

  return templates.filter(template => template !== null);
};

export const mapMaintenanceTemplate = (category: AnnouncementSidebarKey, contentState: MaintenanceContent) => {
  const languages = ['en', 'ko', 'zh'];

  const templates = languages.map(lang => {
    const templateData = getTemplateData(category, lang as 'en' | 'ko' | 'zh');

    if (!templateData) {
      notification.error({ message: `Template data not found for language: ${lang}` });
      return null;
    }

    const formattedTemplate = mapTemplateMaintenance(templateData.headline, templateData.body, contentState);

    return {
      body: formattedTemplate.body,
      description: '',
      headline: formattedTemplate.header,
      language: lang,
    };
  });

  return templates.filter(template => template !== null);
};
