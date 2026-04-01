import type { Locale } from "./config";

export type AppDictionary = {
  layout: {
    brand: string;
    homeLink: string;
    builderLink: string;
    languageLabel: string;
    localeNames: Record<Locale, string>;
  };
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    builderTitle: string;
    builderDescription: string;
  };
  home: {
    badge: string;
    title: string;
    description: string;
    startButton: string;
    templatesButton: string;
    features: {
      formTitle: string;
      formDescription: string;
      previewTitle: string;
      previewDescription: string;
      pdfTitle: string;
      pdfDescription: string;
    };
  };
  builder: {
    loading: string;
    header: {
      title: string;
      description: string;
      exportButton: string;
      exportingButton: string;
      resetButton: string;
      exportHint: string;
      popupBlocked: string;
      pdfFilename: string;
    };
    template: {
      label: string;
      classic: string;
      modern: string;
      minimal: string;
    };
    basics: {
      sectionTitle: string;
      firstNameLabel: string;
      firstNamePlaceholder: string;
      lastNameLabel: string;
      lastNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      titleLabel: string;
      titlePlaceholder: string;
      locationLabel: string;
      locationPlaceholder: string;
      summaryLabel: string;
      summaryPlaceholder: string;
      optional: string;
    };
    experience: {
      sectionTitle: string;
      itemLabel: string;
      addButton: string;
      removeButton: string;
      empty: string;
      companyLabel: string;
      roleLabel: string;
      startDateLabel: string;
      endDateLabel: string;
      locationLabel: string;
      highlightsLabel: string;
      startDatePlaceholder: string;
      endDatePlaceholder: string;
      highlightsPlaceholder: string;
      optional: string;
    };
    education: {
      sectionTitle: string;
      itemLabel: string;
      addButton: string;
      removeButton: string;
      empty: string;
      schoolLabel: string;
      degreeLabel: string;
      startDateLabel: string;
      endDateLabel: string;
      locationLabel: string;
      startDatePlaceholder: string;
      endDatePlaceholder: string;
      optional: string;
    };
    skills: {
      sectionTitle: string;
      itemLabel: string;
      addButton: string;
      removeButton: string;
      empty: string;
      nameLabel: string;
      levelLabel: string;
      beginner: string;
      intermediate: string;
      advanced: string;
    };
    preview: {
      title: string;
      format: string;
    };
    validation: {
      firstNameRequired: string;
      lastNameRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      titleRequired: string;
      companyRequired: string;
      roleRequired: string;
      experienceStartDateRequired: string;
      schoolRequired: string;
      degreeRequired: string;
      educationStartDateRequired: string;
      skillNameRequired: string;
    };
  };
  print: {
    defaultFilename: string;
    loading: string;
    printSaveButton: string;
    closeButton: string;
    warningTitle: string;
    warningBody: string;
    pageTitle: string;
  };
  templates: {
    fullNamePlaceholder: string;
    titlePlaceholder: string;
    rolePlaceholder: string;
    companyPlaceholder: string;
    schoolPlaceholder: string;
    degreePlaceholder: string;
    experienceTitle: string;
    educationTitle: string;
    skillsTitle: string;
    emptyExperience: string;
    emptyEducation: string;
    emptySkills: string;
    levelBeginner: string;
    levelIntermediate: string;
    levelAdvanced: string;
  };
};
