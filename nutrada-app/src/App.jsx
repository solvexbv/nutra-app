import React, { useState, useRef, useEffect } from 'react';
import { Search, Plus, Building2, Package, FileText, CheckCircle2, Clock, ChevronDown, ChevronRight, ExternalLink, Archive, Trash2, X, Check, ArrowLeft, Bell, Upload, Download, Edit2, TrendingUp, ArrowUpRight, ArrowDownRight, Home, Globe, HelpCircle, Languages, Filter, Beaker, AlertTriangle, MapPin, Calendar, CheckSquare, Star, Settings, Users, Lock, Briefcase, Send, Mail, Copy, Clipboard, Menu } from 'lucide-react';
import { AreaChart, Area, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Translations
const translations = {
  nl: {
    dashboard: 'Dashboard', requests: 'Aanvragen', suppliers: 'Leveranciers', ingredients: 'Ingrediënten', discovery: 'Discovery', collapse: 'Inklappen', search: 'Zoeken...',
    welcomeBack: 'Welkom terug! Hier is een overzicht van je activiteiten.', newRequest: 'Nieuwe aanvraag', totalRequests: 'Totaal Aanvragen', pending: 'In Behandeling', approved: 'Goedgekeurd', rejected: 'Afgewezen', suppliersLabel: 'Leveranciers',
    requestsOverTime: 'Aanvragen Over Tijd', last6Months: 'Laatste 6 maanden', suppliersByCountry: 'Leveranciers per Land', distribution: 'Verdeling', topCategories: 'Top Categorieën', viewAll: 'Bekijk alle', recentRequests: 'Recente Aanvragen',
    countryNetherlands: 'Nederland', countryGermany: 'Duitsland', countryBelgium: 'België', countryOther: 'Overig',
    manageRequests: 'Beheer je leveranciersaanvragen per project', searchPlaceholder: 'Zoeken...', archive: 'Archief', showActive: 'Toon actief', addSupplier: 'Leverancier', supplier: 'Leverancier', ingredient: 'Ingrediënt',
    pricePerKg: 'Prijs/kg', moq: 'MOQ', leadTime: 'Levertijd', progress: 'Voortgang', status: 'Status', response: 'Reactie', spec: 'Spec', sample: 'Sample', bbd: 'THT', bbdLong: 'Ten minste houdbaar tot', noRequestsFound: 'Geen aanvragen gevonden',
    noArchivedRequests: 'Geen gearchiveerde aanvragen.', startAddingRequest: 'Begin met het toevoegen van een aanvraag.', backToRequests: 'Terug naar aanvragen', newRequestTitle: 'Nieuwe Aanvraag',
    sendRequestToSuppliers: 'Verstuur een aanvraag naar één of meerdere leveranciers', project: 'Project', selectOrCreateProject: 'Selecteer of maak nieuw project', selectSuppliers: 'Selecteer leveranciers',
    priceInfo: 'Prijsinformatie (optioneel)', notes: 'Notities', anyRemarks: 'Eventuele opmerkingen...', willBeCreated: 'wordt aangemaakt', selectAtLeastOne: 'Selecteer minimaal één leverancier', cancel: 'Annuleren', sendRequests: 'Aanvragen versturen',
    manageSupplierNetwork: 'Beheer je leveranciersnetwerk', addSupplierBtn: 'Leverancier toevoegen', noSuppliersFound: 'Geen leveranciers gevonden', adjustSearch: 'Pas je zoekterm aan of voeg een nieuwe leverancier toe.',
    backToSuppliers: 'Terug naar leveranciers', description: 'Omschrijving', products: 'Producten', certificates: 'Certificaten', documents: 'Documenten', aboutCompany: 'Over dit bedrijf', noDescription: 'Geen omschrijving beschikbaar.',
    specialties: 'Specialiteiten', contactDetails: 'Contactgegevens', contactPerson: 'Contactpersoon', email: 'E-mail', phone: 'Telefoon', noProducts: 'Geen producten geregistreerd.', validUntil: 'Geldig tot',
    noCertificates: 'Geen certificaten geregistreerd.', noDocuments: 'Geen documenten geregistreerd.', uploadDocument: 'Document uploaden', noRequestsForSupplier: 'Geen aanvragen bij deze leverancier.', noNotes: 'Geen notities.',
    products: 'Producten', noProducts: 'Geen producten geregistreerd.', addProduct: 'Product toevoegen', productName: 'Productnaam', productSku: 'Product SKU',
    addNote: 'Notitie toevoegen...', save: 'Opslaan', discoveryDesc: 'Vind nieuwe leveranciers via Nutrada\'s ingredient database', searchIngredients: 'Zoek ingrediënten',
    searchThousands: 'Doorzoek duizenden ingrediënten en vind de juiste leverancier', searchExample: 'Bijv. erwtenproteïne, biologische haver, omega-3...', popularCategories: 'Populaire categorieën',
    needFullAccess: 'Volledige toegang nodig?', upgradeToPro: 'Upgrade naar Nutrada Pro voor onbeperkt zoeken en directe contactgegevens.', viewPro: 'Bekijk Pro',
    addSupplierToProject: 'Leverancier toevoegen', newSupplierTitle: 'Nieuwe Leverancier', companyName: 'Bedrijfsnaam', country: 'Land', certifications: 'Certificeringen', separatedByCommas: 'Gescheiden door komma\'s',
    contactEmail: 'Contact e-mail', add: 'Toevoegen', requestDetails: 'Aanvraag Details', editRequest: 'Bewerk de gegevens van deze aanvraag', saveChanges: 'Wijzigingen opslaan',
    statusPending: 'In behandeling', statusApproved: 'Goedgekeurd', statusRejected: 'Afgewezen', days: 'dagen', weeks: 'weken', months: 'maanden', editNote: 'Bewerken', deleteNote: 'Verwijderen', updateNote: 'Bijwerken', cancelEdit: 'Annuleren',
    allCountries: 'Alle landen', allCertifications: 'Alle certificeringen', allServices: 'Alle services', bulk: 'Bulk', privateLabel: 'Private Label', services: 'Services', city: 'Stad', rating: 'Rating', contact: 'Contact',
    productName: 'Productnaam', category: 'Categorie', addProduct: 'Product toevoegen',
    // New ingredients translations
    myIngredients: 'Mijn Ingrediënten', manageIngredients: 'Zoek wie wat levert in jouw netwerk', addIngredient: 'Ingrediënt toevoegen', internalSku: 'Interne SKU', supplierSku: 'Leverancier SKU', origin: 'Herkomst',
    allergens: 'Allergenen', noIngredients: 'Geen ingrediënten gevonden', addFirstIngredient: 'Voeg je eerste ingrediënt toe om te beginnen.', ingredientDetails: 'Ingrediënt Details', linkedSuppliers: 'Gekoppelde Leveranciers',
    addSupplierLink: 'Leverancier koppelen', price: 'Prijs', noLinkedSuppliers: 'Geen leveranciers gekoppeld', bestPrice: 'Beste Prijs', numSuppliers: 'Leveranciers', allCategories: 'Alle categorieën', allAllergens: 'Alle allergenen',
    containsAllergens: 'Bevat', allergenFree: 'Allergeenvrij', editIngredient: 'Ingrediënt bewerken', deleteIngredient: 'Verwijderen', backToIngredients: 'Terug naar ingrediënten',
    gluten: 'Gluten', dairy: 'Zuivel', soy: 'Soja', nuts: 'Noten', eggs: 'Eieren', fish: 'Vis', shellfish: 'Schaaldieren', sesame: 'Sesam', none: 'Geen',
    // Parameters
    parameters: 'Parameters', packagingSize: 'Verpakkingsgrootte', packagingVolume: 'Volume', packagingType: 'Verpakkingstype', shelfLife: 'Houdbaarheid', storageConditions: 'Opslagcondities',
    organic: 'Biologisch', kosher: 'Kosher', halal: 'Halal', yes: 'Ja', no: 'Nee', editParameters: 'Parameters bewerken', saveParameters: 'Opslaan',
    cultivationType: 'Type', biological: 'Biologisch', conventional: 'Conventioneel', allTypes: 'Alle types',
    otherSuppliers: 'Andere leveranciers in je netwerk', otherSuppliersDesc: 'Deze leveranciers leveren mogelijk ook dit ingrediënt', addToIngredient: 'Koppelen',
    noOtherSuppliers: 'Alle leveranciers zijn al gekoppeld', docs: 'Docs', addDoc: 'Doc toevoegen', editName: 'Naam bewerken',
    // Projects & Tasks
    projects: 'Projecten', activeProjects: 'Actieve Projecten', tasks: 'Taken', myTasks: 'Mijn Taken', startDate: 'Startdatum', endDate: 'Einddatum',
    archiveProject: 'Project archiveren', editProject: 'Project bewerken', noEndDate: 'Geen einddatum', overdue: 'Verlopen', dueIn: 'over',
    dueDays: 'dagen', addTask: 'Taak toevoegen', taskPlaceholder: 'Nieuwe taak...', allPricesReceived: 'Alle prijzen ontvangen',
    pendingPrices: 'prijzen ontbreken', discoverNewSuppliers: 'Ontdek Nieuwe Leveranciers', viewInDiscovery: 'Bekijk in Discovery',
    projectOverview: 'Project Overzicht', completedTasks: 'Voltooide taken', openTasks: 'Open taken',
    // Task editing
    editTask: 'Taak bewerken', taskName: 'Taaknaam', dueDate: 'Deadline',
    // Storage conditions options
    storageOptions: 'Opslagcondities', cool: 'Koel bewaren', dry: 'Droog bewaren', frozen: 'Diepvries', roomTemp: 'Kamertemperatuur',
    protectFromLight: 'Beschermen tegen licht', protectFromHeat: 'Beschermen tegen warmte', ventilated: 'Geventileerd',
    belowTemp: 'Onder temperatuur', humidityControlled: 'Gecontroleerde vochtigheid',
    // Settings
    settings: 'Instellingen', account: 'Account', companyInfo: 'Bedrijfsgegevens', teamMembers: 'Teamleden',
    fullName: 'Volledige naam', email: 'E-mail', currentPassword: 'Huidig wachtwoord', newPassword: 'Nieuw wachtwoord',
    confirmPassword: 'Bevestig wachtwoord', changePassword: 'Wachtwoord wijzigen', companyName: 'Bedrijfsnaam',
    companyAddress: 'Adres', companyCity: 'Stad', companyCountry: 'Land', companyVat: 'BTW-nummer', companyPhone: 'Telefoon',
    inviteUser: 'Gebruiker uitnodigen', role: 'Rol', admin: 'Beheerder', member: 'Lid', viewer: 'Bekijker',
    lastActive: 'Laatst actief', removeUser: 'Verwijderen', requestSettings: 'Aanvraag instellingen',
    rejectionReasons: 'Afwijzingsredenen', rejectionReasonsDesc: 'Beheer de redenen die beschikbaar zijn bij het afwijzen van een leverancier',
    addReason: 'Reden toevoegen', reasonPlaceholder: 'Nieuwe afwijzingsreden...', selectReason: 'Selecteer reden',
    otherReason: 'Andere reden', specifyReason: 'Specificeer reden...', confirmReject: 'Afwijzen bevestigen',
    // AI Insights
    aiInsights: 'AI Inzichten', basedOnActivity: 'Gebaseerd op je activiteit', topRejectionReason: 'Meest voorkomende afwijzingsreden',
    avgResponseTime: 'Gem. reactietijd leveranciers', suppliersNeedingAttention: 'Leveranciers die aandacht nodig hebben',
    priceOpportunity: 'Prijskans', aiSuggestion: 'AI Suggestie', viewDetails: 'Bekijk details',
    // Settings options management
    volumeUnits: 'Volume eenheden', volumeUnitsDesc: 'Beheer de volume eenheden voor verpakkingen',
    packagingTypes: 'Verpakkingstypes', packagingTypesDesc: 'Beheer de beschikbare verpakkingstypes',
    shelfLifeUnits: 'Houdbaarheid eenheden', shelfLifeUnitsDesc: 'Beheer de beschikbare houdbaarheid eenheden',
    addUnit: 'Eenheid toevoegen', addType: 'Type toevoegen', productSettings: 'Product instellingen',
    selectCountries: 'Selecteer landen', selectContinents: 'Selecteer continenten', originRegion: 'Herkomst', continents: 'Continenten',
    packagingAmount: 'Hoeveelheid', packagingType: 'Verpakkingstype', volumeUnit: 'Eenheid',
    // Quick Actions
    quickActions: 'Snelle Acties', addNewSupplier: 'Leverancier toevoegen', addNewIngredient: 'Ingrediënt toevoegen', viewTasks: 'Taken bekijken', viewSuppliers: 'Leveranciers bekijken', discoverSuppliers: 'Ontdek leveranciers',
    analytics: 'Overzicht',
    // Tutorial
    tutorial: 'Rondleiding', startTutorial: 'Start rondleiding', tutorialWelcome: 'Welkom bij Nutrada!', tutorialWelcomeDesc: 'Laten we je door de belangrijkste functies leiden.',
    tutorialDashboard: 'Dashboard', tutorialDashboardDesc: 'Je startpagina met een overzicht van al je activiteiten, projecten en taken.',
    tutorialRequests: 'Aanvragen', tutorialRequestsDesc: 'Beheer hier al je leveranciersaanvragen, georganiseerd per project. Volg prijzen, samples en specificaties.',
    tutorialSuppliers: 'Leveranciers', tutorialSuppliersDesc: 'Je complete leveranciersnetwerk. Voeg nieuwe leveranciers toe en beheer contactgegevens en documenten.',
    tutorialIngredients: 'Ingrediënten', tutorialIngredientsDesc: 'Je ingrediëntendatabase. Koppel leveranciers, vergelijk prijzen en behoud alle productspecificaties.',
    tutorialDiscovery: 'Discovery', tutorialDiscoveryDesc: 'Ontdek nieuwe leveranciers via onze database. Zoek op ingrediënt en vind de perfecte match.',
    tutorialSettings: 'Instellingen', tutorialSettingsDesc: 'Beheer je account, bedrijfsgegevens en teaminstellingen.',
    tutorialComplete: 'Je bent klaar!', tutorialCompleteDesc: 'Je kent nu de basis. Veel succes met Nutrada!',
    welcomeTitle: 'Welkom bij Nutrada', welcomeSubtitle: 'Jouw leveranciers- en ingrediëntenbeheer op één plek', welcomePoint1Title: 'Leverancierskennis', welcomePoint1Desc: 'Deel het assortiment van al je huidige leveranciers met heel je team.', welcomePoint2Title: 'Aanvragen beheren', welcomePoint2Desc: 'Volg de voortgang van al je leveranciersaanvragen op één plek. Track prijzen, samples en specificaties.', welcomePoint3Title: 'RFQs in één keer versturen', welcomePoint3Desc: 'Verstuur een aanvraag naar meerdere leveranciers tegelijk, in plaats van talloze emails.', welcomeGetStarted: 'Aan de slag',
    next: 'Volgende', previous: 'Vorige', finish: 'Afsluiten', skipTutorial: 'Overslaan',
    watchVideo: 'Bekijk video', watchVideoFirst: 'Bekijk eerst de introductievideo',
    linked: 'Gekoppeld', notLinked: 'Niet gekoppeld', linkToInventory: 'Koppelen', unlinkFromInventory: 'Ontkoppelen', inYourInventory: 'In je inventaris', notInInventory: 'Niet in inventaris',
    supplierCatalog: 'Productcatalogus', linkStatus: 'Status',
    // RFQ Section
    rfq: 'RFQ', rfqWizard: 'Nieuwe RFQ', rfqDescription: 'Verstuur aanvragen naar meerdere leveranciers',
    rfqStep1: 'Project', rfqStep2: 'Ingrediënten', rfqStep3: 'Leveranciers', rfqStep4: 'Versturen',
    rfqProjectName: 'Projectnaam', rfqProjectNamePlaceholder: 'Bijv. Nieuwe Proteïne Reep Q1',
    rfqDeadline: 'Deadline', rfqDeadlineOptional: 'optioneel',
    rfqAddIngredient: 'Ingrediënt toevoegen', rfqSelectIngredient: 'Selecteer of voeg toe',
    rfqVolume: 'Volume', rfqVolumeUnit: 'kg', rfqSpecs: 'Specificaties', rfqSpecsPlaceholder: 'Bijv. biologisch, min 80% proteïne',
    rfqSuppliersInNetwork: 'leveranciers in je netwerk', rfqNoSuppliersInNetwork: 'Geen leveranciers in je netwerk',
    rfqSelectSuppliers: 'Selecteer leveranciers om aan te schrijven', rfqSelectedSuppliers: 'geselecteerd',
    rfqOtherSuppliers: 'Andere leveranciers', rfqReviewTitle: 'Review & Verstuur',
    rfqReviewDescription: 'Controleer je aanvraag en verstuur per leverancier',
    rfqEmailPreview: 'Email preview', rfqCopyEmail: 'Kopieer email', rfqOpenInMail: 'Open in mail',
    rfqEmailCopied: 'Email gekopieerd!', rfqIngredients: 'ingrediënten', rfqBack: 'Terug', rfqNext: 'Volgende',
    rfqSend: 'Verstuur aanvragen', rfqCreateProject: 'Project aanmaken', rfqNoIngredients: 'Voeg minimaal één ingrediënt toe',
    rfqNoSuppliers: 'Selecteer minimaal één leverancier', rfqProjectRequired: 'Projectnaam is verplicht',
    rfqNewIngredient: 'Nieuw ingrediënt aanmaken', rfqAddToDatabase: 'Wordt toegevoegd aan je database',
    rfqMoqWarning: 'MOQ is hoger dan gevraagd volume', rfqYourVolume: 'Jouw volume', rfqSupplierMoq: 'Leverancier MOQ',
    rfqSendViaEmail: 'Verstuur per email', rfqSendManually: 'Zelf versturen', rfqCopyRequest: 'Kopieer aanvraag',
    rfqMarkAsSent: 'Markeer als verstuurd', rfqMarkedAsSent: 'Gemarkeerd als verstuurd',
    rfqExcludedCount: 'uitgesloten', rfqAllExcluded: 'Alle ingrediënten uitgesloten',
    rfqAddAnotherIngredient: 'Nog een ingrediënt toevoegen',
    rfqSentViaEmail: 'Verstuurd per email', rfqSentManually: 'Handmatig verstuurd', rfqSentViaCopy: 'Gekopieerd naar klembord',
    editProduct: 'Bewerk product', saveProduct: 'Opslaan', cancelEdit: 'Annuleren',
    emailTemplate: 'E-mail template', emailTemplateDesc: 'Pas de standaard e-mail aan die wordt gegenereerd bij een RFQ aanvraag', emailSubjectTemplate: 'Onderwerp template', emailBodyTemplate: 'Bericht template', templateVariables: 'Beschikbare variabelen', saveTemplate: 'Template opslaan', templateSaved: 'Template opgeslagen',
  },
  en: {
    dashboard: 'Dashboard', requests: 'Requests', suppliers: 'Suppliers', ingredients: 'Ingredients', discovery: 'Discovery', collapse: 'Collapse', search: 'Search...',
    welcomeBack: 'Welcome back! Here\'s an overview of your activities.', newRequest: 'New request', totalRequests: 'Total Requests', pending: 'Pending', approved: 'Approved', rejected: 'Rejected', suppliersLabel: 'Suppliers',
    requestsOverTime: 'Requests Over Time', last6Months: 'Last 6 months', suppliersByCountry: 'Suppliers by Country', distribution: 'Distribution', topCategories: 'Top Categories', viewAll: 'View all', recentRequests: 'Recent Requests',
    countryNetherlands: 'Netherlands', countryGermany: 'Germany', countryBelgium: 'Belgium', countryOther: 'Other',
    manageRequests: 'Manage your supplier requests per project', searchPlaceholder: 'Search...', archive: 'Archive', showActive: 'Show active', addSupplier: 'Supplier', supplier: 'Supplier', ingredient: 'Ingredient',
    pricePerKg: 'Price/kg', moq: 'MOQ', leadTime: 'Lead Time', progress: 'Progress', status: 'Status', response: 'Response', spec: 'Spec', sample: 'Sample', bbd: 'BBD', bbdLong: 'Best Before Date', noRequestsFound: 'No requests found',
    noArchivedRequests: 'No archived requests.', startAddingRequest: 'Start by adding a request.', backToRequests: 'Back to requests', newRequestTitle: 'New Request',
    sendRequestToSuppliers: 'Send a request to one or more suppliers', project: 'Project', selectOrCreateProject: 'Select or create new project', selectSuppliers: 'Select suppliers',
    priceInfo: 'Price information (optional)', notes: 'Notes', anyRemarks: 'Any remarks...', willBeCreated: 'will be created', selectAtLeastOne: 'Select at least one supplier', cancel: 'Cancel', sendRequests: 'Send requests',
    manageSupplierNetwork: 'Manage your supplier network', addSupplierBtn: 'Add supplier', noSuppliersFound: 'No suppliers found', adjustSearch: 'Adjust your search term or add a new supplier.',
    backToSuppliers: 'Back to suppliers', description: 'Description', products: 'Products', certificates: 'Certificates', documents: 'Documents', aboutCompany: 'About this company', noDescription: 'No description available.',
    specialties: 'Specialties', contactDetails: 'Contact details', contactPerson: 'Contact person', email: 'Email', phone: 'Phone', noProducts: 'No products registered.', validUntil: 'Valid until',
    noCertificates: 'No certificates registered.', noDocuments: 'No documents registered.', uploadDocument: 'Upload document', noRequestsForSupplier: 'No requests for this supplier.', noNotes: 'No notes.',
    products: 'Products', noProducts: 'No products registered.', addProduct: 'Add product', productName: 'Product name', productSku: 'Product SKU',
    addNote: 'Add a note...', save: 'Save', discoveryDesc: 'Find new suppliers via Nutrada\'s ingredient database', searchIngredients: 'Search ingredients',
    searchThousands: 'Search thousands of ingredients and find the right supplier', searchExample: 'E.g. pea protein, organic oats, omega-3...', popularCategories: 'Popular categories',
    needFullAccess: 'Need full access?', upgradeToPro: 'Upgrade to Nutrada Pro for unlimited search and direct contact details.', viewPro: 'View Pro',
    addSupplierToProject: 'Add supplier', newSupplierTitle: 'New Supplier', companyName: 'Company name', country: 'Country', certifications: 'Certifications', separatedByCommas: 'Separated by commas',
    contactEmail: 'Contact email', add: 'Add', requestDetails: 'Request Details', editRequest: 'Edit the details of this request', saveChanges: 'Save changes',
    statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected', days: 'days', weeks: 'weeks', months: 'months', editNote: 'Edit', deleteNote: 'Delete', updateNote: 'Update', cancelEdit: 'Cancel',
    allCountries: 'All countries', allCertifications: 'All certifications', allServices: 'All services', bulk: 'Bulk', privateLabel: 'Private Label', services: 'Services', city: 'City', rating: 'Rating', contact: 'Contact',
    productName: 'Product name', category: 'Category', addProduct: 'Add product',
    // New ingredients translations
    myIngredients: 'My Ingredients', manageIngredients: 'Search who supplies what in your network', addIngredient: 'Add ingredient', internalSku: 'Internal SKU', supplierSku: 'Supplier SKU', origin: 'Origin',
    allergens: 'Allergens', noIngredients: 'No ingredients found', addFirstIngredient: 'Add your first ingredient to get started.', ingredientDetails: 'Ingredient Details', linkedSuppliers: 'Linked Suppliers',
    addSupplierLink: 'Link supplier', price: 'Price', noLinkedSuppliers: 'No suppliers linked', bestPrice: 'Best Price', numSuppliers: 'Suppliers', allCategories: 'All categories', allAllergens: 'All allergens',
    containsAllergens: 'Contains', allergenFree: 'Allergen-free', editIngredient: 'Edit ingredient', deleteIngredient: 'Delete', backToIngredients: 'Back to ingredients',
    gluten: 'Gluten', dairy: 'Dairy', soy: 'Soy', nuts: 'Nuts', eggs: 'Eggs', fish: 'Fish', shellfish: 'Shellfish', sesame: 'Sesame', none: 'None',
    // Parameters
    parameters: 'Parameters', packagingSize: 'Packaging Size', packagingVolume: 'Volume', packagingType: 'Packaging Type', shelfLife: 'Shelf Life', storageConditions: 'Storage Conditions',
    organic: 'Organic', kosher: 'Kosher', halal: 'Halal', yes: 'Yes', no: 'No', editParameters: 'Edit parameters', saveParameters: 'Save',
    cultivationType: 'Type', biological: 'Organic', conventional: 'Conventional', allTypes: 'All types',
    otherSuppliers: 'Other suppliers in your network', otherSuppliersDesc: 'These suppliers may also supply this ingredient', addToIngredient: 'Link',
    noOtherSuppliers: 'All suppliers are already linked', docs: 'Docs', addDoc: 'Add doc', editName: 'Edit name',
    // Projects & Tasks
    projects: 'Projects', activeProjects: 'Active Projects', tasks: 'Tasks', myTasks: 'My Tasks', startDate: 'Start Date', endDate: 'End Date',
    archiveProject: 'Archive project', editProject: 'Edit project', noEndDate: 'No end date', overdue: 'Overdue', dueIn: 'due in',
    dueDays: 'days', addTask: 'Add task', taskPlaceholder: 'New task...', allPricesReceived: 'All prices received',
    pendingPrices: 'prices missing', discoverNewSuppliers: 'Discover New Suppliers', viewInDiscovery: 'View in Discovery',
    projectOverview: 'Project Overview', completedTasks: 'Completed tasks', openTasks: 'Open tasks',
    // Task editing
    editTask: 'Edit task', taskName: 'Task name', dueDate: 'Due date',
    // Storage conditions options
    storageOptions: 'Storage conditions', cool: 'Keep cool', dry: 'Keep dry', frozen: 'Frozen', roomTemp: 'Room temperature',
    protectFromLight: 'Protect from light', protectFromHeat: 'Protect from heat', ventilated: 'Ventilated',
    belowTemp: 'Below temperature', humidityControlled: 'Humidity controlled',
    // Settings
    settings: 'Settings', account: 'Account', companyInfo: 'Company Info', teamMembers: 'Team Members',
    fullName: 'Full name', email: 'Email', currentPassword: 'Current password', newPassword: 'New password',
    confirmPassword: 'Confirm password', changePassword: 'Change password', companyName: 'Company name',
    companyAddress: 'Address', companyCity: 'City', companyCountry: 'Country', companyVat: 'VAT number', companyPhone: 'Phone',
    inviteUser: 'Invite user', role: 'Role', admin: 'Admin', member: 'Member', viewer: 'Viewer',
    lastActive: 'Last active', removeUser: 'Remove', requestSettings: 'Request Settings',
    rejectionReasons: 'Rejection Reasons', rejectionReasonsDesc: 'Manage the reasons available when rejecting a supplier',
    addReason: 'Add reason', reasonPlaceholder: 'New rejection reason...', selectReason: 'Select reason',
    otherReason: 'Other reason', specifyReason: 'Specify reason...', confirmReject: 'Confirm rejection',
    // AI Insights
    aiInsights: 'AI Insights', basedOnActivity: 'Based on your activity', topRejectionReason: 'Top rejection reason',
    avgResponseTime: 'Avg. supplier response time', suppliersNeedingAttention: 'Suppliers needing attention',
    priceOpportunity: 'Price opportunity', aiSuggestion: 'AI Suggestion', viewDetails: 'View details',
    // Settings options management
    volumeUnits: 'Volume Units', volumeUnitsDesc: 'Manage the volume units for packaging',
    packagingTypes: 'Packaging Types', packagingTypesDesc: 'Manage the available packaging types',
    shelfLifeUnits: 'Shelf Life Units', shelfLifeUnitsDesc: 'Manage the available shelf life units',
    addUnit: 'Add unit', addType: 'Add type', productSettings: 'Product Settings',
    selectCountries: 'Select countries', selectContinents: 'Select continents', originRegion: 'Origin', continents: 'Continents',
    packagingAmount: 'Amount', packagingType: 'Packaging type', volumeUnit: 'Unit',
    // Quick Actions
    quickActions: 'Quick Actions', addNewSupplier: 'Add Supplier', addNewIngredient: 'Add Ingredient', viewTasks: 'View Tasks', viewSuppliers: 'View Suppliers', discoverSuppliers: 'Discover Suppliers',
    analytics: 'Overview',
    // Tutorial
    tutorial: 'Tutorial', startTutorial: 'Start tutorial', tutorialWelcome: 'Welcome to Nutrada!', tutorialWelcomeDesc: 'Let us guide you through the key features.',
    tutorialDashboard: 'Dashboard', tutorialDashboardDesc: 'Your home page with an overview of all your activities, projects and tasks.',
    tutorialRequests: 'Requests', tutorialRequestsDesc: 'Manage all your supplier requests here, organized by project. Track prices, samples and specifications.',
    tutorialSuppliers: 'Suppliers', tutorialSuppliersDesc: 'Your complete supplier network. Add new suppliers and manage contact details and documents.',
    tutorialIngredients: 'Ingredients', tutorialIngredientsDesc: 'Your ingredient database. Link suppliers, compare prices and maintain all product specifications.',
    tutorialDiscovery: 'Discovery', tutorialDiscoveryDesc: 'Discover new suppliers through our database. Search by ingredient and find the perfect match.',
    tutorialSettings: 'Settings', tutorialSettingsDesc: 'Manage your account, company details and team settings.',
    tutorialComplete: 'You\'re all set!', tutorialCompleteDesc: 'You now know the basics. Good luck with Nutrada!',
    welcomeTitle: 'Welcome to Nutrada', welcomeSubtitle: 'Your supplier and ingredient management in one place', welcomePoint1Title: 'Supplier knowledge', welcomePoint1Desc: 'Share the product range of all your current suppliers with your entire team.', welcomePoint2Title: 'Manage inquiries', welcomePoint2Desc: 'Track the progress of all your supplier requests in one place. Monitor prices, samples and specifications.', welcomePoint3Title: 'Send RFQs at once', welcomePoint3Desc: 'Send a request to multiple suppliers at once, instead of countless emails.', welcomeGetStarted: 'Get started',
    next: 'Next', previous: 'Previous', finish: 'Finish', skipTutorial: 'Skip',
    watchVideo: 'Watch video', watchVideoFirst: 'Watch the intro video first',
    linked: 'Linked', notLinked: 'Not linked', linkToInventory: 'Link', unlinkFromInventory: 'Unlink', inYourInventory: 'In your inventory', notInInventory: 'Not in inventory',
    supplierCatalog: 'Product Catalog', linkStatus: 'Status',
    // RFQ Section
    rfq: 'RFQ', rfqWizard: 'New RFQ', rfqDescription: 'Send requests to multiple suppliers',
    rfqStep1: 'Project', rfqStep2: 'Ingredients', rfqStep3: 'Suppliers', rfqStep4: 'Send',
    rfqProjectName: 'Project name', rfqProjectNamePlaceholder: 'E.g. New Protein Bar Q1',
    rfqDeadline: 'Deadline', rfqDeadlineOptional: 'optional',
    rfqAddIngredient: 'Add ingredient', rfqSelectIngredient: 'Select or add new',
    rfqVolume: 'Volume', rfqVolumeUnit: 'kg', rfqSpecs: 'Specifications', rfqSpecsPlaceholder: 'E.g. organic, min 80% protein',
    rfqSuppliersInNetwork: 'suppliers in your network', rfqNoSuppliersInNetwork: 'No suppliers in your network',
    rfqSelectSuppliers: 'Select suppliers to contact', rfqSelectedSuppliers: 'selected',
    rfqOtherSuppliers: 'Other suppliers', rfqReviewTitle: 'Review & Send',
    rfqReviewDescription: 'Review your request and send per supplier',
    rfqEmailPreview: 'Email preview', rfqCopyEmail: 'Copy email', rfqOpenInMail: 'Open in mail',
    rfqEmailCopied: 'Email copied!', rfqIngredients: 'ingredients', rfqBack: 'Back', rfqNext: 'Next',
    rfqSend: 'Send requests', rfqCreateProject: 'Create project', rfqNoIngredients: 'Add at least one ingredient',
    rfqNoSuppliers: 'Select at least one supplier', rfqProjectRequired: 'Project name is required',
    rfqNewIngredient: 'Create new ingredient', rfqAddToDatabase: 'Will be added to your database',
    rfqMoqWarning: 'MOQ is higher than requested volume', rfqYourVolume: 'Your volume', rfqSupplierMoq: 'Supplier MOQ',
    rfqSendViaEmail: 'Send via email', rfqSendManually: 'Send manually', rfqCopyRequest: 'Copy request',
    rfqMarkAsSent: 'Mark as sent', rfqMarkedAsSent: 'Marked as sent',
    rfqExcludedCount: 'excluded', rfqAllExcluded: 'All ingredients excluded',
    rfqAddAnotherIngredient: 'Add another ingredient',
    rfqSentViaEmail: 'Sent via email', rfqSentManually: 'Sent manually', rfqSentViaCopy: 'Copied to clipboard',
    editProduct: 'Edit product', saveProduct: 'Save',
    emailTemplate: 'Email template', emailTemplateDesc: 'Customize the default email generated for RFQ requests', emailSubjectTemplate: 'Subject template', emailBodyTemplate: 'Message template', templateVariables: 'Available variables', saveTemplate: 'Save template', templateSaved: 'Template saved',
  },
  de: {
    dashboard: 'Dashboard', requests: 'Anfragen', suppliers: 'Lieferanten', ingredients: 'Zutaten', discovery: 'Entdecken', collapse: 'Einklappen', search: 'Suchen...',
    welcomeBack: 'Willkommen zurück! Hier ist eine Übersicht Ihrer Aktivitäten.', newRequest: 'Neue Anfrage', totalRequests: 'Gesamtanfragen', pending: 'Ausstehend', approved: 'Genehmigt', rejected: 'Abgelehnt', suppliersLabel: 'Lieferanten',
    requestsOverTime: 'Anfragen im Zeitverlauf', last6Months: 'Letzte 6 Monate', suppliersByCountry: 'Lieferanten nach Land', distribution: 'Verteilung', topCategories: 'Top-Kategorien', viewAll: 'Alle anzeigen', recentRequests: 'Letzte Anfragen',
    countryNetherlands: 'Niederlande', countryGermany: 'Deutschland', countryBelgium: 'Belgien', countryOther: 'Sonstige',
    manageRequests: 'Verwalten Sie Ihre Lieferantenanfragen pro Projekt', searchPlaceholder: 'Suchen...', archive: 'Archiv', showActive: 'Aktive anzeigen', addSupplier: 'Lieferant', supplier: 'Lieferant', ingredient: 'Zutat',
    pricePerKg: 'Preis/kg', moq: 'MOQ', leadTime: 'Lieferzeit', progress: 'Fortschritt', status: 'Status', response: 'Antwort', spec: 'Spez.', sample: 'Muster', bbd: 'MHD', bbdLong: 'Mindesthaltbarkeitsdatum', noRequestsFound: 'Keine Anfragen gefunden',
    noArchivedRequests: 'Keine archivierten Anfragen.', startAddingRequest: 'Beginnen Sie mit dem Hinzufügen einer Anfrage.', backToRequests: 'Zurück zu Anfragen', newRequestTitle: 'Neue Anfrage',
    sendRequestToSuppliers: 'Senden Sie eine Anfrage an einen oder mehrere Lieferanten', project: 'Projekt', selectOrCreateProject: 'Projekt auswählen oder erstellen', selectSuppliers: 'Lieferanten auswählen',
    priceInfo: 'Preisinformationen (optional)', notes: 'Notizen', anyRemarks: 'Eventuelle Bemerkungen...', willBeCreated: 'wird erstellt', selectAtLeastOne: 'Mindestens einen Lieferanten auswählen', cancel: 'Abbrechen', sendRequests: 'Anfragen senden',
    manageSupplierNetwork: 'Verwalten Sie Ihr Lieferantennetzwerk', addSupplierBtn: 'Lieferant hinzufügen', noSuppliersFound: 'Keine Lieferanten gefunden', adjustSearch: 'Passen Sie Ihren Suchbegriff an oder fügen Sie einen neuen Lieferanten hinzu.',
    backToSuppliers: 'Zurück zu Lieferanten', description: 'Beschreibung', products: 'Produkte', certificates: 'Zertifikate', documents: 'Dokumente', aboutCompany: 'Über dieses Unternehmen', noDescription: 'Keine Beschreibung verfügbar.',
    specialties: 'Spezialitäten', contactDetails: 'Kontaktdaten', contactPerson: 'Ansprechpartner', email: 'E-Mail', phone: 'Telefon', noProducts: 'Keine Produkte registriert.', validUntil: 'Gültig bis',
    noCertificates: 'Keine Zertifikate registriert.', noDocuments: 'Keine Dokumente registriert.', uploadDocument: 'Dokument hochladen', noRequestsForSupplier: 'Keine Anfragen bei diesem Lieferanten.', noNotes: 'Keine Notizen.',
    addNote: 'Notiz hinzufügen...', save: 'Speichern', discoveryDesc: 'Finden Sie neue Lieferanten über Nutradas Zutatendatenbank', searchIngredients: 'Zutaten suchen',
    searchThousands: 'Durchsuchen Sie tausende Zutaten und finden Sie den richtigen Lieferanten', searchExample: 'Z.B. Erbsenprotein, Bio-Hafer, Omega-3...', popularCategories: 'Beliebte Kategorien',
    needFullAccess: 'Vollzugriff benötigt?', upgradeToPro: 'Upgrade auf Nutrada Pro für unbegrenzte Suche und direkte Kontaktdaten.', viewPro: 'Pro ansehen',
    addSupplierToProject: 'Lieferant hinzufügen', newSupplierTitle: 'Neuer Lieferant', companyName: 'Firmenname', country: 'Land', certifications: 'Zertifizierungen', separatedByCommas: 'Durch Kommas getrennt',
    contactEmail: 'Kontakt-E-Mail', add: 'Hinzufügen', requestDetails: 'Anfragedetails', editRequest: 'Details dieser Anfrage bearbeiten', saveChanges: 'Änderungen speichern',
    statusPending: 'Ausstehend', statusApproved: 'Genehmigt', statusRejected: 'Abgelehnt', days: 'Tage', weeks: 'Wochen', months: 'Monate', editNote: 'Bearbeiten', deleteNote: 'Löschen', updateNote: 'Aktualisieren', cancelEdit: 'Abbrechen',
    allCountries: 'Alle Länder', allCertifications: 'Alle Zertifizierungen', allServices: 'Alle Dienste', bulk: 'Bulk', privateLabel: 'Eigenmarke', services: 'Dienste', city: 'Stadt', rating: 'Bewertung', contact: 'Kontakt',
    productName: 'Produktname', category: 'Kategorie', addProduct: 'Produkt hinzufügen',
    // Ingredients translations
    myIngredients: 'Meine Zutaten', manageIngredients: 'Suchen Sie wer was in Ihrem Netzwerk liefert', addIngredient: 'Zutat hinzufügen', internalSku: 'Interne SKU', supplierSku: 'Lieferanten-SKU', origin: 'Herkunft',
    allergens: 'Allergene', noIngredients: 'Keine Zutaten gefunden', addFirstIngredient: 'Fügen Sie Ihre erste Zutat hinzu, um zu beginnen.', ingredientDetails: 'Zutatendetails', linkedSuppliers: 'Verknüpfte Lieferanten',
    addSupplierLink: 'Lieferant verknüpfen', price: 'Preis', noLinkedSuppliers: 'Keine Lieferanten verknüpft', bestPrice: 'Bester Preis', numSuppliers: 'Lieferanten', allCategories: 'Alle Kategorien', allAllergens: 'Alle Allergene',
    containsAllergens: 'Enthält', allergenFree: 'Allergenfrei', editIngredient: 'Zutat bearbeiten', deleteIngredient: 'Löschen', backToIngredients: 'Zurück zu Zutaten',
    gluten: 'Gluten', dairy: 'Milch', soy: 'Soja', nuts: 'Nüsse', eggs: 'Eier', fish: 'Fisch', shellfish: 'Schalentiere', sesame: 'Sesam', none: 'Keine',
    // Parameters
    parameters: 'Parameter', packagingSize: 'Verpackungsgröße', packagingVolume: 'Volumen', packagingType: 'Verpackungsart', shelfLife: 'Haltbarkeit', storageConditions: 'Lagerbedingungen',
    organic: 'Bio', kosher: 'Koscher', halal: 'Halal', yes: 'Ja', no: 'Nein', editParameters: 'Parameter bearbeiten', saveParameters: 'Speichern',
    cultivationType: 'Typ', biological: 'Bio', conventional: 'Konventionell', allTypes: 'Alle Typen',
    otherSuppliers: 'Andere Lieferanten in Ihrem Netzwerk', otherSuppliersDesc: 'Diese Lieferanten liefern möglicherweise auch diese Zutat', addToIngredient: 'Verknüpfen',
    noOtherSuppliers: 'Alle Lieferanten sind bereits verknüpft', docs: 'Doks', addDoc: 'Dok hinzufügen', editName: 'Name bearbeiten',
    // Projects & Tasks
    projects: 'Projekte', activeProjects: 'Aktive Projekte', tasks: 'Aufgaben', myTasks: 'Meine Aufgaben', startDate: 'Startdatum', endDate: 'Enddatum',
    archiveProject: 'Projekt archivieren', editProject: 'Projekt bearbeiten', noEndDate: 'Kein Enddatum', overdue: 'Überfällig', dueIn: 'fällig in',
    dueDays: 'Tagen', addTask: 'Aufgabe hinzufügen', taskPlaceholder: 'Neue Aufgabe...', allPricesReceived: 'Alle Preise erhalten',
    pendingPrices: 'Preise fehlen', discoverNewSuppliers: 'Neue Lieferanten entdecken', viewInDiscovery: 'In Entdecken ansehen',
    projectOverview: 'Projektübersicht', completedTasks: 'Erledigte Aufgaben', openTasks: 'Offene Aufgaben',
    // Task editing
    editTask: 'Aufgabe bearbeiten', taskName: 'Aufgabenname', dueDate: 'Fälligkeitsdatum',
    // Storage conditions options
    storageOptions: 'Lagerbedingungen', cool: 'Kühl lagern', dry: 'Trocken lagern', frozen: 'Tiefgekühlt', roomTemp: 'Raumtemperatur',
    protectFromLight: 'Vor Licht schützen', protectFromHeat: 'Vor Wärme schützen', ventilated: 'Belüftet',
    belowTemp: 'Unter Temperatur', humidityControlled: 'Feuchtigkeitskontrolliert',
    // Settings
    settings: 'Einstellungen', account: 'Konto', companyInfo: 'Firmeninfo', teamMembers: 'Teammitglieder',
    fullName: 'Vollständiger Name', currentPassword: 'Aktuelles Passwort', newPassword: 'Neues Passwort',
    confirmPassword: 'Passwort bestätigen', changePassword: 'Passwort ändern',
    companyAddress: 'Adresse', companyCity: 'Stadt', companyCountry: 'Land', companyVat: 'USt-IdNr.', companyPhone: 'Telefon',
    inviteUser: 'Benutzer einladen', role: 'Rolle', admin: 'Administrator', member: 'Mitglied', viewer: 'Betrachter',
    lastActive: 'Zuletzt aktiv', removeUser: 'Entfernen', requestSettings: 'Anfrageeinstellungen',
    rejectionReasons: 'Ablehnungsgründe', rejectionReasonsDesc: 'Verwalten Sie die verfügbaren Gründe bei der Ablehnung eines Lieferanten',
    addReason: 'Grund hinzufügen', reasonPlaceholder: 'Neuer Ablehnungsgrund...', selectReason: 'Grund auswählen',
    otherReason: 'Anderer Grund', specifyReason: 'Grund angeben...', confirmReject: 'Ablehnung bestätigen',
    // AI Insights
    aiInsights: 'KI-Einblicke', basedOnActivity: 'Basierend auf Ihrer Aktivität', topRejectionReason: 'Häufigster Ablehnungsgrund',
    avgResponseTime: 'Durchschn. Lieferanten-Antwortzeit', suppliersNeedingAttention: 'Lieferanten, die Aufmerksamkeit benötigen',
    priceOpportunity: 'Preischance', aiSuggestion: 'KI-Vorschlag', viewDetails: 'Details anzeigen',
    // Settings options management
    volumeUnits: 'Volumeneinheiten', volumeUnitsDesc: 'Verwalten Sie die Volumeneinheiten für Verpackungen',
    packagingTypes: 'Verpackungsarten', packagingTypesDesc: 'Verwalten Sie die verfügbaren Verpackungsarten',
    shelfLifeUnits: 'Haltbarkeitseinheiten', shelfLifeUnitsDesc: 'Verwalten Sie die verfügbaren Haltbarkeitseinheiten',
    addUnit: 'Einheit hinzufügen', addType: 'Typ hinzufügen', productSettings: 'Produkteinstellungen',
    selectCountries: 'Länder auswählen', selectContinents: 'Kontinente auswählen', originRegion: 'Herkunft', continents: 'Kontinente',
    packagingAmount: 'Menge', volumeUnit: 'Einheit',
    // Quick Actions
    quickActions: 'Schnellzugriff', addNewSupplier: 'Lieferant hinzufügen', addNewIngredient: 'Zutat hinzufügen', viewTasks: 'Aufgaben anzeigen', viewSuppliers: 'Lieferanten anzeigen', discoverSuppliers: 'Lieferanten entdecken',
    analytics: 'Übersicht',
    // Tutorial
    tutorial: 'Einführung', startTutorial: 'Einführung starten', tutorialWelcome: 'Willkommen bei Nutrada!', tutorialWelcomeDesc: 'Lassen Sie uns Sie durch die wichtigsten Funktionen führen.',
    tutorialDashboard: 'Dashboard', tutorialDashboardDesc: 'Ihre Startseite mit einem Überblick über alle Aktivitäten, Projekte und Aufgaben.',
    tutorialRequests: 'Anfragen', tutorialRequestsDesc: 'Verwalten Sie hier alle Ihre Lieferantenanfragen, organisiert nach Projekt. Verfolgen Sie Preise, Muster und Spezifikationen.',
    tutorialSuppliers: 'Lieferanten', tutorialSuppliersDesc: 'Ihr komplettes Lieferantennetzwerk. Fügen Sie neue Lieferanten hinzu und verwalten Sie Kontaktdaten und Dokumente.',
    tutorialIngredients: 'Zutaten', tutorialIngredientsDesc: 'Ihre Zutatendatenbank. Verknüpfen Sie Lieferanten, vergleichen Sie Preise und pflegen Sie alle Produktspezifikationen.',
    tutorialDiscovery: 'Entdecken', tutorialDiscoveryDesc: 'Entdecken Sie neue Lieferanten über unsere Datenbank. Suchen Sie nach Zutaten und finden Sie die perfekte Übereinstimmung.',
    tutorialSettings: 'Einstellungen', tutorialSettingsDesc: 'Verwalten Sie Ihr Konto, Firmendaten und Teameinstellungen.',
    tutorialComplete: 'Sie sind bereit!', tutorialCompleteDesc: 'Sie kennen jetzt die Grundlagen. Viel Erfolg mit Nutrada!',
    welcomeTitle: 'Willkommen bei Nutrada', welcomeSubtitle: 'Ihre Lieferanten- und Zutatenverwaltung an einem Ort', welcomePoint1Title: 'Lieferantenwissen', welcomePoint1Desc: 'Teilen Sie das Sortiment aller Ihrer aktuellen Lieferanten mit Ihrem gesamten Team.', welcomePoint2Title: 'Anfragen verwalten', welcomePoint2Desc: 'Verfolgen Sie den Fortschritt aller Lieferantenanfragen an einem Ort. Überwachen Sie Preise, Muster und Spezifikationen.', welcomePoint3Title: 'RFQs auf einmal senden', welcomePoint3Desc: 'Senden Sie eine Anfrage an mehrere Lieferanten gleichzeitig, anstatt unzählige E-Mails.', welcomeGetStarted: 'Loslegen',
    next: 'Weiter', previous: 'Zurück', finish: 'Fertig', skipTutorial: 'Überspringen',
    watchVideo: 'Video ansehen', watchVideoFirst: 'Zuerst das Einführungsvideo ansehen',
    linked: 'Verknüpft', notLinked: 'Nicht verknüpft', linkToInventory: 'Verknüpfen', unlinkFromInventory: 'Trennen', inYourInventory: 'In Ihrem Inventar', notInInventory: 'Nicht im Inventar',
    supplierCatalog: 'Produktkatalog', linkStatus: 'Status',
    // RFQ Section
    rfq: 'RFQ', rfqWizard: 'Neue RFQ', rfqDescription: 'Anfragen an mehrere Lieferanten senden',
    rfqStep1: 'Projekt', rfqStep2: 'Zutaten', rfqStep3: 'Lieferanten', rfqStep4: 'Senden',
    rfqProjectName: 'Projektname', rfqProjectNamePlaceholder: 'Z.B. Neuer Proteinriegel Q1',
    rfqDeadline: 'Frist', rfqDeadlineOptional: 'optional',
    rfqAddIngredient: 'Zutat hinzufügen', rfqSelectIngredient: 'Auswählen oder hinzufügen',
    rfqVolume: 'Volumen', rfqVolumeUnit: 'kg', rfqSpecs: 'Spezifikationen', rfqSpecsPlaceholder: 'Z.B. bio, min 80% Protein',
    rfqSuppliersInNetwork: 'Lieferanten in Ihrem Netzwerk', rfqNoSuppliersInNetwork: 'Keine Lieferanten in Ihrem Netzwerk',
    rfqSelectSuppliers: 'Lieferanten zum Kontaktieren auswählen', rfqSelectedSuppliers: 'ausgewählt',
    rfqOtherSuppliers: 'Andere Lieferanten', rfqReviewTitle: 'Überprüfen & Senden',
    rfqReviewDescription: 'Überprüfen Sie Ihre Anfrage und senden Sie pro Lieferant',
    rfqEmailPreview: 'E-Mail-Vorschau', rfqCopyEmail: 'E-Mail kopieren', rfqOpenInMail: 'In Mail öffnen',
    rfqEmailCopied: 'E-Mail kopiert!', rfqIngredients: 'Zutaten', rfqBack: 'Zurück', rfqNext: 'Weiter',
    rfqSend: 'Anfragen senden', rfqCreateProject: 'Projekt erstellen', rfqNoIngredients: 'Mindestens eine Zutat hinzufügen',
    rfqNoSuppliers: 'Mindestens einen Lieferanten auswählen', rfqProjectRequired: 'Projektname ist erforderlich',
    rfqNewIngredient: 'Neue Zutat erstellen', rfqAddToDatabase: 'Wird zu Ihrer Datenbank hinzugefügt',
    rfqMoqWarning: 'MOQ ist höher als angefordertes Volumen', rfqYourVolume: 'Ihr Volumen', rfqSupplierMoq: 'Lieferanten MOQ',
    rfqSendViaEmail: 'Per E-Mail senden', rfqSendManually: 'Manuell senden', rfqCopyRequest: 'Anfrage kopieren',
    rfqMarkAsSent: 'Als gesendet markieren', rfqMarkedAsSent: 'Als gesendet markiert',
    rfqExcludedCount: 'ausgeschlossen', rfqAllExcluded: 'Alle Zutaten ausgeschlossen',
    rfqAddAnotherIngredient: 'Weitere Zutat hinzufügen',
    rfqSentViaEmail: 'Per E-Mail gesendet', rfqSentManually: 'Manuell gesendet', rfqSentViaCopy: 'In Zwischenablage kopiert',
    editProduct: 'Produkt bearbeiten', saveProduct: 'Speichern',
    emailTemplate: 'E-Mail-Vorlage', emailTemplateDesc: 'Passen Sie die Standard-E-Mail für RFQ-Anfragen an', emailSubjectTemplate: 'Betreff-Vorlage', emailBodyTemplate: 'Nachricht-Vorlage', templateVariables: 'Verfügbare Variablen', saveTemplate: 'Vorlage speichern', templateSaved: 'Vorlage gespeichert',
  }
};

// Chart data
const requestsOverTime = [
  { month: 'Aug', requests: 12, approved: 8 }, { month: 'Sep', requests: 19, approved: 14 }, { month: 'Oct', requests: 15, approved: 11 },
  { month: 'Nov', requests: 24, approved: 18 }, { month: 'Dec', requests: 18, approved: 15 }, { month: 'Jan', requests: 28, approved: 20 },
];
const suppliersByCountry = [
  { key: 'countryNetherlands', value: 12, color: '#008060' }, { key: 'countryGermany', value: 8, color: '#00a47c' },
  { key: 'countryBelgium', value: 5, color: '#5c6ac4' }, { key: 'countryOther', value: 7, color: '#95bf47' },
];
const categoryData = [
  { category: 'Proteïnen', count: 15 }, { category: 'Granen', count: 12 }, { category: 'Vezels', count: 8 }, { category: 'Vitamines', count: 6 }, { category: 'Mineralen', count: 4 },
];

// Mock Data - Requests
const initialRequests = [
  { id: 1, project: 'Nieuwe Proteïne Reep Q1', supplierId: 1, supplier: 'BioNutri GmbH', ingredient: 'Erwtenproteïne Isolaat', price: 4.50, moqAmount: 500, moqUnit: 'KG', leadTimeAmount: 3, leadTimeUnit: 'weken', bbd: '2027-06-15', responseReceived: true, specReceived: true, sampleReceived: false, notes: 'Goede kwaliteit', status: 'pending', createdAt: '2026-01-10', archived: false },
  { id: 2, project: 'Nieuwe Proteïne Reep Q1', supplierId: 2, supplier: 'NordicPro AS', ingredient: 'Erwtenproteïne Isolaat', price: 4.80, moqAmount: 250, moqUnit: 'KG', leadTimeAmount: 2, leadTimeUnit: 'weken', bbd: '2027-08-20', responseReceived: true, specReceived: true, sampleReceived: true, notes: 'Sample goedgekeurd', status: 'approved', createdAt: '2026-01-08', archived: false },
  { id: 3, project: 'Nieuwe Proteïne Reep Q1', supplierId: 4, supplier: 'AsiaPro Ltd', ingredient: 'Erwtenproteïne Isolaat', price: 3.20, moqAmount: 1000, moqUnit: 'KG', leadTimeAmount: 6, leadTimeUnit: 'weken', bbd: '2027-03-01', responseReceived: true, specReceived: false, sampleReceived: false, notes: 'MOQ te hoog', status: 'rejected', createdAt: '2026-01-05', archived: false },
  { id: 4, project: 'Vegan Shake Reformulatie', supplierId: 3, supplier: 'GreenLeaf Ingredients', ingredient: 'Biologische Haver', price: 1.80, moqAmount: 200, moqUnit: 'KG', leadTimeAmount: 1, leadTimeUnit: 'weken', bbd: '2026-12-01', responseReceived: true, specReceived: true, sampleReceived: true, notes: 'Prima optie', status: 'approved', createdAt: '2026-01-03', archived: false },
  { id: 5, project: 'Vegan Shake Reformulatie', supplierId: 5, supplier: 'Dutch Oats BV', ingredient: 'Biologische Haver', price: null, moqAmount: null, moqUnit: 'KG', leadTimeAmount: null, leadTimeUnit: 'dagen', bbd: null, responseReceived: false, specReceived: false, sampleReceived: false, notes: 'Wachten op reactie', status: 'pending', createdAt: '2026-01-12', archived: false }
];

// Mock Data - Projects
const initialProjects = [
  { id: 1, name: 'Nieuwe Proteïne Reep Q1', startDate: '2026-01-05', endDate: '2026-01-31', archived: false },
  { id: 2, name: 'Vegan Shake Reformulatie', startDate: '2026-01-03', endDate: '2026-02-15', archived: false },
  { id: 3, name: 'Omega-3 Supplement', startDate: '2025-11-15', endDate: '2026-01-10', archived: true },
];

// Mock Data - Tasks
const initialTasks = [
  { id: 1, text: 'Sample beoordelen BioNutri', project: 'Nieuwe Proteïne Reep Q1', dueDate: '2026-01-20', completed: false },
  { id: 2, text: 'Prijsonderhandeling NordicPro', project: 'Nieuwe Proteïne Reep Q1', dueDate: '2026-01-22', completed: false },
  { id: 3, text: 'Follow-up Dutch Oats BV', project: 'Vegan Shake Reformulatie', dueDate: '2026-01-18', completed: false },
  { id: 4, text: 'Certificaten opvragen GreenLeaf', project: 'Vegan Shake Reformulatie', dueDate: '2026-01-12', completed: true },
];

// Mock Data - Featured Suppliers (Discovery)
const featuredSuppliers = [
  { id: 101, name: 'AlgaePro Nordic', country: 'IJsland', specialty: 'Algen & Omega-3', rating: 5, isNew: true },
  { id: 102, name: 'OrganicSource EU', country: 'België', specialty: 'Biologische Granen', rating: 4, isNew: true },
  { id: 103, name: 'FiberTech Solutions', country: 'Duitsland', specialty: 'Functionele Vezels', rating: 4, isNew: false },
];

// Mock Data - Company & Team
const initialCompanyData = {
  name: 'FoodTech Innovations BV',
  address: 'Innovatielaan 42',
  city: 'Amsterdam',
  country: 'Nederland',
  vat: 'NL123456789B01',
  phone: '+31 20 123 4567'
};

const initialTeamMembers = [
  { id: 1, name: 'Jan de Vries', email: 'jan@foodtech.nl', role: 'admin', lastActive: '2026-01-14', avatar: 'JD' },
  { id: 2, name: 'Lisa Bakker', email: 'lisa@foodtech.nl', role: 'member', lastActive: '2026-01-13', avatar: 'LB' },
  { id: 3, name: 'Tom Jansen', email: 'tom@foodtech.nl', role: 'member', lastActive: '2026-01-12', avatar: 'TJ' },
  { id: 4, name: 'Sara Visser', email: 'sara@foodtech.nl', role: 'viewer', lastActive: '2026-01-10', avatar: 'SV' },
];

const initialRejectionReasons = [
  { id: 1, text: 'Prijs te hoog' },
  { id: 2, text: 'MOQ te hoog' },
  { id: 3, text: 'Levertijd te lang' },
  { id: 4, text: 'Kwaliteit niet voldoende' },
  { id: 5, text: 'Ontbrekende certificeringen' },
  { id: 6, text: 'Geen sample ontvangen' },
  { id: 7, text: 'Communicatie problemen' },
];

// Mock Data - Suppliers
const initialSuppliers = [
  { id: 1, name: 'BioNutri GmbH', country: 'Duitsland', city: 'Hamburg', website: 'www.bionutri.de', description: 'Toonaangevende Duitse producent van plantaardige eiwitten.', specialties: ['Proteïne-isolaten', 'Aminozuren'], services: ['Bulk', 'Private Label'], certifications: [{ name: 'BIO', validUntil: '2025-06-30' }, { name: 'FSSC 22000', validUntil: '2025-12-31' }, { name: 'Kosher', validUntil: '2025-03-15' }], documents: [{ name: 'Company Profile 2024', type: 'PDF', date: '2024-01-10' }], contact: 'info@bionutri.de', contactPerson: 'Hans Mueller', phone: '+49 40 1234567', rating: 4, notes: [{ id: 1, text: 'Betrouwbare leverancier.', author: 'Jan de Vries', timestamp: '2024-01-10 14:32' }], products: [
    { id: 1, name: 'Erwtenproteïne Isolaat 85%', sku: 'BN-PPI-85', category: 'Proteïnen', price: 4.50, moq: '500 KG', leadTime: '3 weken', origin: 'Duitsland' },
    { id: 2, name: 'Erwtenproteïne Concentraat 55%', sku: 'BN-PPC-55', category: 'Proteïnen', price: 3.20, moq: '500 KG', leadTime: '3 weken', origin: 'Duitsland' },
    { id: 3, name: 'Rijstproteïne 80%', sku: 'BN-RP-80', category: 'Proteïnen', price: 5.10, moq: '250 KG', leadTime: '4 weken', origin: 'Duitsland' },
    { id: 4, name: 'Hennepproteïne', sku: 'BN-HP-50', category: 'Proteïnen', price: 6.80, moq: '100 KG', leadTime: '2 weken', origin: 'Duitsland' },
    { id: 5, name: 'L-Arginine', sku: 'BN-ARG', category: 'Aminozuren', price: 12.50, moq: '50 KG', leadTime: '2 weken', origin: 'Duitsland' },
  ]},
  { id: 2, name: 'NordicPro AS', country: 'Noorwegen', city: 'Oslo', website: 'www.nordicpro.no', description: 'Premium kwaliteit proteïnen en omega-vetzuren.', specialties: ['Proteïne-isolaten', 'Omega-3'], services: ['Bulk'], certifications: [{ name: 'MSC', validUntil: '2025-08-20' }, { name: 'FSSC 22000', validUntil: '2025-11-30' }], documents: [], contact: 'sales@nordicpro.no', contactPerson: 'Erik Larsen', phone: '+47 22 123456', rating: 5, notes: [], products: [
    { id: 1, name: 'Erwtenproteïne Isolaat 85%', sku: 'NP-PP90', category: 'Proteïnen', price: 4.80, moq: '250 KG', leadTime: '2 weken', origin: 'Noorwegen' },
    { id: 2, name: 'Omega-3 Visolie', sku: 'NP-OM3', category: 'Omega-3', price: 15.00, moq: '100 KG', leadTime: '3 weken', origin: 'Noorwegen' },
    { id: 3, name: 'Omega-3 Algenolie', sku: 'NP-OM3-ALG', category: 'Omega-3', price: 22.00, moq: '50 KG', leadTime: '4 weken', origin: 'Noorwegen' },
    { id: 4, name: 'Krill Olie', sku: 'NP-KRL', category: 'Omega-3', price: 35.00, moq: '25 KG', leadTime: '4 weken', origin: 'Noorwegen' },
  ]},
  { id: 3, name: 'GreenLeaf Ingredients', country: 'Nederland', city: 'Wageningen', website: 'www.greenleaf.nl', description: 'Nederlandse leverancier van biologische granen.', specialties: ['Granen', 'Zaden', 'Biologisch'], services: ['Bulk', 'Private Label'], certifications: [{ name: 'BIO', validUntil: '2025-09-30' }, { name: 'SKAL', validUntil: '2025-09-30' }], documents: [], contact: 'inkoop@greenleaf.nl', contactPerson: 'Marieke de Boer', phone: '+31 317 123456', rating: 4, notes: [], products: [
    { id: 1, name: 'Biologische Haver', sku: 'GL-BIO-HAV', category: 'Granen', price: 1.80, moq: '200 KG', leadTime: '1 week', origin: 'Nederland' },
    { id: 2, name: 'Biologische Tarwe', sku: 'GL-BIO-TAR', category: 'Granen', price: 1.50, moq: '200 KG', leadTime: '1 week', origin: 'Nederland' },
    { id: 3, name: 'Biologische Spelt', sku: 'GL-BIO-SPE', category: 'Granen', price: 2.20, moq: '100 KG', leadTime: '1 week', origin: 'Nederland' },
    { id: 4, name: 'Chiazaad', sku: 'GL-CHIA', category: 'Zaden', price: 4.50, moq: '50 KG', leadTime: '2 weken', origin: 'Zuid-Amerika' },
    { id: 5, name: 'Lijnzaad', sku: 'GL-LIJN', category: 'Zaden', price: 2.80, moq: '100 KG', leadTime: '1 week', origin: 'Nederland' },
  ]},
  { id: 4, name: 'AsiaPro Ltd', country: 'China', city: 'Shanghai', website: 'www.asiapro.cn', description: 'Grote Chinese producent van plantaardige ingrediënten.', specialties: ['Proteïne-isolaten', 'Vezels'], services: ['Bulk'], certifications: [{ name: 'ISO 22000', validUntil: '2025-04-30' }], documents: [], contact: 'export@asiapro.cn', contactPerson: 'David Chen', phone: '+86 21 12345678', rating: 3, notes: [], products: [
    { id: 1, name: 'Erwtenproteïne Isolaat 85%', sku: 'AP-PPI', category: 'Proteïnen', price: 3.20, moq: '1000 KG', leadTime: '6 weken', origin: 'China' },
    { id: 2, name: 'Sojaproteïne Isolaat', sku: 'AP-SPI', category: 'Proteïnen', price: 2.80, moq: '1000 KG', leadTime: '6 weken', origin: 'China' },
    { id: 3, name: 'Bamboevezel', sku: 'AP-BF', category: 'Vezels', price: 4.00, moq: '500 KG', leadTime: '5 weken', origin: 'China' },
    { id: 4, name: 'Inuline', sku: 'AP-INU', category: 'Vezels', price: 3.50, moq: '500 KG', leadTime: '5 weken', origin: 'China' },
  ]},
  { id: 5, name: 'Dutch Oats BV', country: 'Nederland', city: 'Groningen', website: 'www.dutchoats.nl', description: 'Gespecialiseerd in Nederlandse haver.', specialties: ['Granen', 'Haver'], services: ['Bulk', 'Private Label'], certifications: [{ name: 'BIO', validUntil: '2025-10-31' }], documents: [], contact: 'sales@dutchoats.nl', contactPerson: 'Jan Bakker', phone: '+31 50 1234567', rating: 4, notes: [], products: [
    { id: 1, name: 'Biologische Haver', sku: 'DO-HAV-01', category: 'Granen', price: 1.75, moq: '100 KG', leadTime: '5 dagen', origin: 'Nederland' },
    { id: 2, name: 'Havervlokken', sku: 'DO-HAV-VL', category: 'Granen', price: 1.90, moq: '100 KG', leadTime: '5 dagen', origin: 'Nederland' },
    { id: 3, name: 'Havermeel', sku: 'DO-HAV-ML', category: 'Granen', price: 2.10, moq: '100 KG', leadTime: '5 dagen', origin: 'Nederland' },
    { id: 4, name: 'Haverzemelen', sku: 'DO-HAV-ZE', category: 'Granen', price: 1.40, moq: '50 KG', leadTime: '5 dagen', origin: 'Nederland' },
  ]}
];

// Mock Data - Ingredients (A-Z comprehensive list)
const initialIngredients = [
  // A
  { id: 1, name: 'Aardbeienpoeder', category: 'Fruit', internalSku: 'AARD-001', origins: ['Polen'], allergens: [], packagingAmount: 10, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-AARD', price: 12.50, moq: '50 KG', leadTime: '2 weken', origin: 'Polen' }] },
  { id: 2, name: 'Amandelmeel', category: 'Noten', internalSku: 'AMAN-002', origins: ['Spanje'], allergens: ['Noten'], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-ALM', price: 8.90, moq: '100 KG', leadTime: '2 weken', origin: 'Spanje' }] },
  // B
  { id: 3, name: 'Bananenpoeder', category: 'Fruit', internalSku: 'BAN-003', origins: ['Ecuador'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-BAN', price: 4.20, moq: '500 KG', leadTime: '4 weken', origin: 'Ecuador' }] },
  { id: 4, name: 'Biologische Haver', category: 'Granen', internalSku: 'HAV-004', origins: ['Nederland'], allergens: ['Gluten'], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'biologisch', kosher: false, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-HAV', price: 1.80, moq: '200 KG', leadTime: '1 week', origin: 'Nederland' }, { supplierId: 5, supplierName: 'Dutch Oats BV', supplierSku: 'DO-HAV', price: 1.75, moq: '100 KG', leadTime: '5 dagen', origin: 'Nederland' }] },
  // C
  { id: 5, name: 'Cacaopoeder', category: 'Cacao', internalSku: 'CAC-005', origins: ['Ghana'], allergens: [], packagingAmount: 20, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-CAC', price: 3.80, moq: '200 KG', leadTime: '3 weken', origin: 'Ghana' }] },
  { id: 6, name: 'Chiazaden', category: 'Zaden', internalSku: 'CHIA-006', origins: ['Peru'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-CHIA', price: 3.40, moq: '100 KG', leadTime: '2 weken', origin: 'Peru' }] },
  // D
  { id: 7, name: 'Dadelsiroop', category: 'Zoetstoffen', internalSku: 'DAD-007', origins: ['Tunesië'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-DAD', price: 2.90, moq: '500 KG', leadTime: '5 weken', origin: 'Tunesië' }] },
  // E
  { id: 8, name: 'Erwtenproteïne Isolaat 85%', category: 'Proteïnen', internalSku: 'PPI-008', origins: ['EU'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-PPI', price: 4.50, moq: '500 KG', leadTime: '3 weken', origin: 'Duitsland' }, { supplierId: 2, supplierName: 'NordicPro AS', supplierSku: 'NP-PPI', price: 4.80, moq: '250 KG', leadTime: '2 weken', origin: 'Noorwegen' }, { supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-PPI', price: 3.20, moq: '1000 KG', leadTime: '6 weken', origin: 'China' }] },
  // F
  { id: 9, name: 'Frambozenpoeder', category: 'Fruit', internalSku: 'FRAM-009', origins: ['Servië'], allergens: [], packagingAmount: 10, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-FRAM', price: 18.50, moq: '25 KG', leadTime: '2 weken', origin: 'Servië' }] },
  // G
  { id: 10, name: 'Gemberolie', category: 'Vetten & Oliën', internalSku: 'GEM-010', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-GEM', price: 15.00, moq: '100 KG', leadTime: '4 weken', origin: 'China' }] },
  { id: 11, name: 'Guarana Extract', category: 'Extracten', internalSku: 'GUA-011', origins: ['Brazilië'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-GUA', price: 22.00, moq: '50 KG', leadTime: '3 weken', origin: 'Brazilië' }] },
  // H
  { id: 12, name: 'Hennepeiwit', category: 'Proteïnen', internalSku: 'HEN-012', origins: ['Canada'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 2, supplierName: 'NordicPro AS', supplierSku: 'NP-HEN', price: 6.80, moq: '200 KG', leadTime: '3 weken', origin: 'Canada' }] },
  { id: 13, name: 'Honing', category: 'Zoetstoffen', internalSku: 'HON-013', origins: ['Argentinië'], allergens: [], packagingAmount: 300, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-HON', price: 3.20, moq: '600 KG', leadTime: '4 weken', origin: 'Argentinië' }] },
  // I
  { id: 14, name: 'Inuline', category: 'Vezels', internalSku: 'INU-014', origins: ['België'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-INU', price: 2.80, moq: '500 KG', leadTime: '2 weken', origin: 'België' }] },
  // J
  { id: 15, name: 'Johannesbroodpitmeel', category: 'Verdikkingsmiddelen', internalSku: 'JOH-015', origins: ['Spanje'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-JOH', price: 8.50, moq: '100 KG', leadTime: '2 weken', origin: 'Spanje' }] },
  // K
  { id: 16, name: 'Kokosolie', category: 'Vetten & Oliën', internalSku: 'KOK-016', origins: ['Filipijnen'], allergens: [], packagingAmount: 190, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-KOK', price: 2.10, moq: '950 KG', leadTime: '5 weken', origin: 'Filipijnen' }] },
  { id: 17, name: 'Kurkuma Extract', category: 'Extracten', internalSku: 'KUR-017', origins: ['India'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-KUR', price: 18.00, moq: '50 KG', leadTime: '4 weken', origin: 'India' }] },
  // L
  { id: 18, name: 'Lecithine (Soja)', category: 'Emulgatoren', internalSku: 'LEC-018', origins: ['Brazilië'], allergens: ['Soja'], packagingAmount: 190, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-LEC', price: 2.20, moq: '380 KG', leadTime: '3 weken', origin: 'Brazilië' }] },
  { id: 19, name: 'Lijnzaad', category: 'Zaden', internalSku: 'LIJN-019', origins: ['Canada'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 2, supplierName: 'NordicPro AS', supplierSku: 'NP-LIJN', price: 1.60, moq: '500 KG', leadTime: '3 weken', origin: 'Canada' }] },
  // M
  { id: 20, name: 'Magnesiumcitraat', category: 'Mineralen', internalSku: 'MAG-020', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-MAG', price: 4.50, moq: '500 KG', leadTime: '5 weken', origin: 'China' }] },
  { id: 21, name: 'MCT Olie', category: 'Vetten & Oliën', internalSku: 'MCT-021', origins: ['Maleisië'], allergens: [], packagingAmount: 190, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-MCT', price: 3.80, moq: '950 KG', leadTime: '5 weken', origin: 'Maleisië' }] },
  // N
  { id: 22, name: 'Niacinamide (B3)', category: 'Vitamines', internalSku: 'NIA-022', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-NIA', price: 12.00, moq: '100 KG', leadTime: '4 weken', origin: 'China' }] },
  // O
  { id: 23, name: 'Omega-3 Visolie', category: 'Vetten & Oliën', internalSku: 'OME-023', origins: ['Noorwegen'], allergens: ['Vis'], packagingAmount: 190, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool'], cultivationType: 'conventioneel', kosher: false, halal: false, suppliers: [{ supplierId: 2, supplierName: 'NordicPro AS', supplierSku: 'NP-OME', price: 8.50, moq: '380 KG', leadTime: '2 weken', origin: 'Noorwegen' }] },
  // P
  { id: 24, name: 'Psylliumvezels', category: 'Vezels', internalSku: 'PSY-024', origins: ['India'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-PSY', price: 4.80, moq: '250 KG', leadTime: '4 weken', origin: 'India' }] },
  // Q
  { id: 25, name: 'Quinoa', category: 'Granen', internalSku: 'QUI-025', origins: ['Bolivia'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-QUI', price: 3.60, moq: '200 KG', leadTime: '4 weken', origin: 'Bolivia' }] },
  // R
  { id: 26, name: 'Rijstproteïne', category: 'Proteïnen', internalSku: 'RIJ-026', origins: ['Thailand'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-RIJ', price: 3.90, moq: '500 KG', leadTime: '5 weken', origin: 'Thailand' }] },
  // S
  { id: 27, name: 'Stevia Extract', category: 'Zoetstoffen', internalSku: 'STE-027', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-STE', price: 85.00, moq: '25 KG', leadTime: '4 weken', origin: 'China' }] },
  { id: 28, name: 'Spirulina', category: 'Algen', internalSku: 'SPI-028', origins: ['India'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'biologisch', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-SPI', price: 14.00, moq: '100 KG', leadTime: '4 weken', origin: 'India' }] },
  // T
  { id: 29, name: 'Tapiocazetmeel', category: 'Zetmelen', internalSku: 'TAP-029', origins: ['Thailand'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-TAP', price: 0.95, moq: '1000 KG', leadTime: '5 weken', origin: 'Thailand' }] },
  // U
  { id: 30, name: 'Uiensap Concentraat', category: 'Groenten', internalSku: 'UIE-030', origins: ['Nederland'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 18, shelfLifeUnit: 'maanden', storageConditions: ['cool'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 5, supplierName: 'Dutch Oats BV', supplierSku: 'DO-UIE', price: 2.80, moq: '100 KG', leadTime: '1 week', origin: 'Nederland' }] },
  // V
  { id: 31, name: 'Vanille Extract', category: 'Extracten', internalSku: 'VAN-031', origins: ['Madagaskar'], allergens: [], packagingAmount: 5, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-VAN', price: 450.00, moq: '5 KG', leadTime: '3 weken', origin: 'Madagaskar' }] },
  { id: 32, name: 'Vitamine C', category: 'Vitamines', internalSku: 'VITC-032', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-VITC', price: 5.50, moq: '100 KG', leadTime: '4 weken', origin: 'China' }] },
  // W
  { id: 33, name: 'Weiproteïne Concentraat 80%', category: 'Proteïnen', internalSku: 'WPC-033', origins: ['EU'], allergens: ['Zuivel'], packagingAmount: 20, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 24, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: false, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-WPC', price: 5.20, moq: '500 KG', leadTime: '2 weken', origin: 'Duitsland' }] },
  // X
  { id: 34, name: 'Xanthaangom', category: 'Verdikkingsmiddelen', internalSku: 'XAN-034', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-XAN', price: 6.50, moq: '250 KG', leadTime: '4 weken', origin: 'China' }] },
  // Y
  { id: 35, name: 'Yoghurtpoeder', category: 'Zuivel', internalSku: 'YOG-035', origins: ['Duitsland'], allergens: ['Zuivel'], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['cool', 'dry'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 1, supplierName: 'BioNutri GmbH', supplierSku: 'BN-YOG', price: 6.80, moq: '200 KG', leadTime: '2 weken', origin: 'Duitsland' }] },
  // Z
  { id: 36, name: 'Zinkgluconaat', category: 'Mineralen', internalSku: 'ZIN-036', origins: ['China'], allergens: [], packagingAmount: 25, packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: 36, shelfLifeUnit: 'maanden', storageConditions: ['dry', 'roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 4, supplierName: 'AsiaPro Ltd', supplierSku: 'AP-ZIN', price: 8.00, moq: '100 KG', leadTime: '4 weken', origin: 'China' }] },
  { id: 37, name: 'Zonnebloemolie', category: 'Vetten & Oliën', internalSku: 'ZON-037', origins: ['Oekraïne'], allergens: [], packagingAmount: 190, packagingVolumeUnit: 'KG', packagingType: 'Drums', shelfLifeAmount: 12, shelfLifeUnit: 'maanden', storageConditions: ['roomTemp'], cultivationType: 'conventioneel', kosher: true, halal: true, suppliers: [{ supplierId: 3, supplierName: 'GreenLeaf Ingredients', supplierSku: 'GL-ZON', price: 1.40, moq: '380 KG', leadTime: '3 weken', origin: 'Oekraïne' }] },
];

const currentUser = { name: 'Jan de Vries', initials: 'JD' };
const allergenOptions = ['Gluten', 'Zuivel', 'Soja', 'Noten', 'Eieren', 'Vis', 'Schaaldieren', 'Sesam'];
const categoryOptions = ['Proteïnen', 'Granen', 'Zaden', 'Vezels', 'Vitamines', 'Mineralen', 'Cacao', 'Emulgatoren', 'Zoetstoffen', 'Vetten & Oliën'];

// Configurable options (managed in settings)
const initialVolumeUnits = [
  { id: 1, name: 'KG' }, { id: 2, name: 'Gram' }, { id: 3, name: 'Liter' }, { id: 4, name: 'ML' }, { id: 5, name: 'Ton' }, { id: 6, name: 'LBS' }
];
const initialPackagingTypes = [
  { id: 1, name: 'Zakken', nl: 'Zakken', en: 'Bags', de: 'Säcke' }, { id: 2, name: 'Balen', nl: 'Balen', en: 'Bales', de: 'Ballen' }, { id: 3, name: 'Drums', nl: 'Drums', en: 'Drums', de: 'Fässer' }, { id: 4, name: 'Dozen', nl: 'Dozen', en: 'Boxes', de: 'Kartons' }, { id: 5, name: 'Pallets', nl: 'Pallets', en: 'Pallets', de: 'Paletten' }, { id: 6, name: 'Potten', nl: 'Potten', en: 'Jars', de: 'Gläser' }, { id: 7, name: 'Emmers', nl: 'Emmers', en: 'Buckets', de: 'Eimer' }, { id: 8, name: 'IBC', nl: 'IBC', en: 'IBC', de: 'IBC' }, { id: 9, name: 'Big Bags', nl: 'Big Bags', en: 'Big Bags', de: 'Big Bags' }, { id: 10, name: 'Vaten', nl: 'Vaten', en: 'Barrels', de: 'Fässer' }
];
const initialShelfLifeUnits = [
  { id: 1, name: 'uren', nl: 'Uren', en: 'Hours', de: 'Stunden' }, { id: 2, name: 'dagen', nl: 'Dagen', en: 'Days', de: 'Tage' }, { id: 3, name: 'weken', nl: 'Weken', en: 'Weeks', de: 'Wochen' }, { id: 4, name: 'maanden', nl: 'Maanden', en: 'Months', de: 'Monate' }
];

// Countries and Continents
const continents = ['Afrika', 'Azië', 'Europa', 'Noord-Amerika', 'Oceanië', 'Zuid-Amerika'];
const countries = [
  'Afghanistan', 'Albanië', 'Algerije', 'Andorra', 'Angola', 'Argentinië', 'Armenië', 'Australië', 'Azerbeidzjan',
  'Bahama\'s', 'Bangladesh', 'België', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnië', 'Botswana', 'Brazilië', 'Brunei', 'Bulgarije', 'Burkina Faso',
  'Cambodja', 'Cameroen', 'Canada', 'Chili', 'China', 'Colombia', 'Congo', 'Costa Rica', 'Kroatië', 'Cuba', 'Cyprus', 'Tsjechië',
  'Denemarken', 'Djibouti', 'Dominicaanse Republiek', 'Duitsland',
  'Ecuador', 'Egypte', 'El Salvador', 'Estland', 'Ethiopië', 'EU',
  'Fiji', 'Filipijnen', 'Finland', 'Frankrijk',
  'Gabon', 'Gambia', 'Georgië', 'Ghana', 'Griekenland', 'Guatemala', 'Guinee',
  'Haïti', 'Honduras', 'Hongarije',
  'IJsland', 'India', 'Indonesië', 'Irak', 'Iran', 'Ierland', 'Israël', 'Italië', 'Ivoorkust',
  'Jamaica', 'Japan', 'Jordanië',
  'Kazachstan', 'Kenia', 'Koeweit', 'Kirgizië',
  'Laos', 'Letland', 'Libanon', 'Liberia', 'Libië', 'Liechtenstein', 'Litouwen', 'Luxemburg',
  'Madagaskar', 'Malawi', 'Maleisië', 'Mali', 'Malta', 'Marokko', 'Mauritanië', 'Mauritius', 'Mexico', 'Moldavië', 'Monaco', 'Mongolië', 'Montenegro', 'Mozambique', 'Myanmar',
  'Namibië', 'Nederland', 'Nepal', 'Nicaragua', 'Niger', 'Nigeria', 'Noord-Korea', 'Noord-Macedonië', 'Noorwegen', 'Nieuw-Zeeland',
  'Oekraïne', 'Oeganda', 'Oman', 'Oostenrijk', 'Oezbekistan',
  'Pakistan', 'Panama', 'Papua-Nieuw-Guinea', 'Paraguay', 'Peru', 'Polen', 'Portugal',
  'Qatar',
  'Roemenië', 'Rusland', 'Rwanda',
  'Saoedi-Arabië', 'Senegal', 'Servië', 'Sierra Leone', 'Singapore', 'Slovenië', 'Slowakije', 'Soedan', 'Somalië', 'Spanje', 'Sri Lanka', 'Suriname', 'Swaziland', 'Syrië', 'Zuid-Afrika', 'Zuid-Korea', 'Zuid-Soedan', 'Zweden', 'Zwitserland',
  'Taiwan', 'Tanzania', 'Thailand', 'Togo', 'Trinidad en Tobago', 'Tunesië', 'Turkije', 'Turkmenistan',
  'VAE', 'Venezuela', 'Verenigd Koninkrijk', 'Verenigde Staten', 'Vietnam',
  'Yemen',
  'Zambia', 'Zimbabwe'
];
const storageConditionOptions = [
  { id: 'cool', nl: 'Koel bewaren (<15°C)', en: 'Keep cool (<15°C)', de: 'Kühl lagern (<15°C)' },
  { id: 'dry', nl: 'Droog bewaren', en: 'Keep dry', de: 'Trocken lagern' },
  { id: 'frozen', nl: 'Diepvries (-18°C)', en: 'Frozen (-18°C)', de: 'Tiefgekühlt (-18°C)' },
  { id: 'humidity', nl: 'Gecontroleerde vochtigheid', en: 'Humidity controlled', de: 'Feuchtigkeitskontrolliert' },
  { id: 'light', nl: 'Beschermen tegen licht', en: 'Protect from light', de: 'Vor Licht schützen' },
  { id: 'heat', nl: 'Beschermen tegen warmte', en: 'Protect from heat', de: 'Vor Wärme schützen' },
  { id: 'roomTemp', nl: 'Kamertemperatuur (15-25°C)', en: 'Room temperature (15-25°C)', de: 'Raumtemperatur (15-25°C)' },
  { id: 'ventilated', nl: 'Geventileerde ruimte', en: 'Ventilated area', de: 'Belüfteter Bereich' },
];

// Components
const FilterDropdown = ({ label, options, selected, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', handler); return () => document.removeEventListener('mousedown', handler); }, []);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className={`flex items-center gap-2 px-3 py-1.5 text-sm border rounded-lg ${selected.length > 0 ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
        <Filter size={14} />{label}{selected.length > 0 && <span className="px-1.5 py-0.5 bg-green-600 text-white text-xs rounded-full">{selected.length}</span>}<ChevronDown size={14} className={isOpen ? 'rotate-180' : ''} />
      </button>
      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-[180px] py-1">
          {selected.length > 0 && <button onClick={() => onChange([])} className="w-full text-left px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-50 border-b border-gray-100">Clear all</button>}
          {options.map((option) => (
            <label key={option} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" checked={selected.includes(option)} onChange={() => onChange(selected.includes(option) ? selected.filter(s => s !== option) : [...selected, option])} className="w-4 h-4 text-green-600 border-gray-300 rounded" />
              <span className="text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status, t }) => {
  const styles = { pending: 'bg-yellow-100 text-yellow-800', approved: 'bg-green-100 text-green-800', rejected: 'bg-red-100 text-red-800' };
  const labels = { pending: t.statusPending, approved: t.statusApproved, rejected: t.statusRejected };
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{labels[status]}</span>;
};

const StatusDropdown = ({ status, onChange, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', handler); return () => document.removeEventListener('mousedown', handler); }, []);
  const styles = { pending: 'bg-yellow-100 text-yellow-800', approved: 'bg-green-100 text-green-800', rejected: 'bg-red-100 text-red-800' };
  const labels = { pending: t.statusPending, approved: t.statusApproved, rejected: t.statusRejected };
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]} hover:opacity-80`}>{labels[status]} ▾</button>
      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[120px]">
          {['pending', 'approved', 'rejected'].map(s => (
            <button key={s} onClick={() => { onChange(s); setIsOpen(false); }} className="w-full text-left px-3 py-1.5 text-xs hover:bg-gray-50 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${s === 'pending' ? 'bg-yellow-400' : s === 'approved' ? 'bg-green-400' : 'bg-red-400'}`}></span>{labels[s]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const CheckIndicator = ({ checked, label }) => (
  <div className="flex items-center gap-1.5">
    {checked ? <CheckCircle2 size={14} className="text-green-600" /> : <Clock size={14} className="text-gray-300" />}
    <span className={`text-xs ${checked ? 'text-gray-700' : 'text-gray-400'}`}>{label}</span>
  </div>
);

const RatingStars = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg key={star} className={`w-4 h-4 ${star <= rating ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const formatPrice = (price) => (price === null || price === undefined || price === '') ? '-' : `€${parseFloat(price).toFixed(2)}`;
const formatLeadTime = (amount, unit, t) => { if (!amount) return '-'; const labels = { dagen: t.days, weken: t.weeks, maanden: t.months }; return `${amount} ${labels[unit] || unit}`; };

const StatCard = ({ title, value, change, changeType, icon: Icon, color }) => {
  const colors = { green: 'bg-green-50 text-green-600', blue: 'bg-blue-50 text-blue-600', purple: 'bg-purple-50 text-purple-600', orange: 'bg-orange-50 text-orange-600' };
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}><Icon size={20} /></div>
        {change && <div className={`flex items-center gap-1 text-xs font-medium ${changeType === 'up' ? 'text-green-600' : 'text-red-600'}`}>{changeType === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</div>}
      </div>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{title}</p>
    </div>
  );
};

const MultiSelectDropdown = ({ options, selected, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', handler); return () => document.removeEventListener('mousedown', handler); }, []);
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-lg text-sm flex items-center justify-between">
        <span className={selected.length === 0 ? 'text-gray-400' : 'text-gray-900'}>{selected.length === 0 ? placeholder : `${selected.length} selected`}</span>
        <ChevronDown size={16} className={`text-gray-400 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <label key={option.id} className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" checked={selected.includes(option.id)} onChange={() => onChange(selected.includes(option.id) ? selected.filter(s => s !== option.id) : [...selected, option.id])} className="w-4 h-4 text-green-600 border-gray-300 rounded" />
              <div><p className="text-sm font-medium text-gray-900">{option.name}</p><p className="text-xs text-gray-500">{option.country}</p></div>
            </label>
          ))}
        </div>
      )}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selected.map((id) => { const s = options.find(o => o.id === id); return <span key={id} className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">{s?.name}<button type="button" onClick={() => onChange(selected.filter(x => x !== id))}><X size={12} /></button></span>; })}
        </div>
      )}
    </div>
  );
};

const SingleSupplierDropdown = ({ options, selected, onChange, placeholder, excludeIds = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const filtered = options.filter(o => !excludeIds.includes(o.id));
  useEffect(() => { const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', handler); return () => document.removeEventListener('mousedown', handler); }, []);
  const sel = options.find(o => o.id === selected);
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-lg text-sm flex items-center justify-between">
        <span className={!selected ? 'text-gray-400' : 'text-gray-900'}>{sel ? sel.name : placeholder}</span><ChevronDown size={16} className={`text-gray-400 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {filtered.map((option) => (<button key={option.id} type="button" onClick={() => { onChange(option.id); setIsOpen(false); }} className="w-full text-left px-3 py-2.5 hover:bg-gray-50"><p className="text-sm font-medium text-gray-900">{option.name}</p><p className="text-xs text-gray-500">{option.country}</p></button>))}
        </div>
      )}
    </div>
  );
};

// Main App
export default function NutradaApp() {
  const [language, setLanguage] = useState('nl');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const t = translations[language];
  
  // Helper to get localized text from objects with nl/en/de keys
  const loc = (obj) => obj?.[language] || obj?.en || obj?.nl || '';
  const locText = (nl, en, de) => language === 'nl' ? nl : language === 'en' ? en : de;
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [requests, setRequests] = useState(initialRequests);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [expandedProjects, setExpandedProjects] = useState(['Nieuwe Proteïne Reep Q1', 'Vegan Shake Reformulatie']);
  
  // Settings state
  const [settingsTab, setSettingsTab] = useState('account');
  const [emailTemplate, setEmailTemplate] = useState({
    subject: 'RFQ: {projectName}',
    body: `Beste {contactPerson},

Graag ontvangen wij een offerte voor de volgende producten:

{ingredientList}

Graag ontvangen we informatie over:
- Prijs per kg
- MOQ
- Levertijd
- Specificaties

{deadline}

Met vriendelijke groet`
  });
  const [companyData, setCompanyData] = useState(initialCompanyData);
  const [teamMembers, setTeamMembers] = useState(initialTeamMembers);
  const [rejectionReasons, setRejectionReasons] = useState(initialRejectionReasons);
  const [newReasonText, setNewReasonText] = useState('');
  const [userProfile, setUserProfile] = useState({ name: 'Jan de Vries', email: 'jan@foodtech.nl' });
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  
  // Configurable options state
  const [volumeUnits, setVolumeUnits] = useState(initialVolumeUnits);
  const [packagingTypes, setPackagingTypes] = useState(initialPackagingTypes);
  const [shelfLifeUnits, setShelfLifeUnits] = useState(initialShelfLifeUnits);
  const [newVolumeUnit, setNewVolumeUnit] = useState('');
  const [newPackagingType, setNewPackagingType] = useState('');
  const [newShelfLifeUnit, setNewShelfLifeUnit] = useState('');
  
  // Rejection modal state
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectingRequestId, setRejectingRequestId] = useState(null);
  const [selectedRejectReason, setSelectedRejectReason] = useState('');
  const [customRejectReason, setCustomRejectReason] = useState('');
  const [showArchived, setShowArchived] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [discoverySearch, setDiscoverySearch] = useState('');
  const [ingredientSearchQuery, setIngredientSearchQuery] = useState('');
  const [showIngredientDropdown, setShowIngredientDropdown] = useState(false);
  const [supplierSearchQuery, setSupplierSearchQuery] = useState('');
  
  // Tutorial state
  const [showTutorial, setShowTutorial] = useState(false);
  const [showWelcomeOverlay, setShowWelcomeOverlay] = useState(true);
  
  // RFQ Wizard state
  const [rfqStep, setRfqStep] = useState(1);
  const [rfqProject, setRfqProject] = useState({ name: '', deadline: '' });
  const [rfqIngredients, setRfqIngredients] = useState([]);
  const [rfqSelectedSuppliers, setRfqSelectedSuppliers] = useState({}); // { ingredientId: [supplierId, ...] }
  const [rfqNewIngredientInput, setRfqNewIngredientInput] = useState('');
  const [rfqShowIngredientDropdown, setRfqShowIngredientDropdown] = useState(false);
  const [rfqCopiedEmail, setRfqCopiedEmail] = useState(null);
  const [rfqExcludedIngredients, setRfqExcludedIngredients] = useState({}); // { supplierId: [ingredientId, ...] }
  const [rfqSentMethods, setRfqSentMethods] = useState({}); // { supplierId: 'email' | 'manual' | 'copy' }
  const [rfqShowWizard, setRfqShowWizard] = useState(false); // false = show overview, true = show wizard
  const [tutorialStep, setTutorialStep] = useState(0);
  
  const tutorialSteps = [
    { key: 'welcome', icon: '👋' },
    { key: 'dashboard', icon: Home, tab: 'dashboard' },
    { key: 'requests', icon: FileText, tab: 'rfq' },
    { key: 'suppliers', icon: Building2, tab: 'suppliers' },
    { key: 'ingredients', icon: Beaker, tab: 'ingredients' },
    { key: 'discovery', icon: Globe, tab: 'discovery' },
    { key: 'settings', icon: Settings, tab: 'settings' },
    { key: 'complete', icon: '🎉' },
  ];
  const [showSupplierDropdown, setShowSupplierDropdown] = useState(false);
  const [showOriginDropdown, setShowOriginDropdown] = useState(false);
  const [originSearchQuery, setOriginSearchQuery] = useState('');
  const [showStorageDropdown, setShowStorageDropdown] = useState(false);
  const [showNewSupplierModal, setShowNewSupplierModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [supplierTab, setSupplierTab] = useState('description');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editingRequestData, setEditingRequestData] = useState(null);
  const [newRowProject, setNewRowProject] = useState(null);
  const [newRowData, setNewRowData] = useState(null);

  // Supplier filters
  const [countryFilter, setCountryFilter] = useState([]);
  const [certFilter, setCertFilter] = useState([]);
  const [serviceFilter, setServiceFilter] = useState([]);

  // Ingredient filters
  const [ingredientCategoryFilter, setIngredientCategoryFilter] = useState([]);
  const [cultivationTypeFilter, setCultivationTypeFilter] = useState([]);
  const [ingredientAllergenFilter, setIngredientAllergenFilter] = useState([]);

  // Ingredient state
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [showNewIngredientModal, setShowNewIngredientModal] = useState(false);
  const [showAddSupplierToIngredient, setShowAddSupplierToIngredient] = useState(false);
  const [editingIngredientParams, setEditingIngredientParams] = useState(false);
  const [editingIngredientName, setEditingIngredientName] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedParams, setEditedParams] = useState({});
  const [newIngredient, setNewIngredient] = useState({ name: '', category: '', internalSku: '', origins: [], allergens: [], packagingAmount: '', packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: '', shelfLifeUnit: 'maanden', storageConditions: [], cultivationType: 'conventioneel', kosher: false, halal: false });
  
  // Task editing state
  const [editingTask, setEditingTask] = useState(null);
  const [editedTaskData, setEditedTaskData] = useState({});
  const [newSupplierLink, setNewSupplierLink] = useState({ supplierId: null, supplierSku: '', price: '', moq: '', leadTime: '', origin: '' });

  // Project editing state
  const [editingProject, setEditingProject] = useState(null);
  const [editedProjectData, setEditedProjectData] = useState({});
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskProject, setNewTaskProject] = useState('');

  // Notes state
  const [newNote, setNewNote] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null); // { supplierId, productId }
  const [editingProductData, setEditingProductData] = useState(null); // { name, sku, price, moq, category }
  const [editingNoteText, setEditingNoteText] = useState('');

  // New request form
  const [newRequest, setNewRequest] = useState({ project: '', selectedSuppliers: [], ingredient: '', price: '', moqAmount: '', moqUnit: 'KG', leadTimeAmount: '', leadTimeUnit: 'weken', notes: '', startDate: new Date().toISOString().split('T')[0], endDate: '' });
  const [newSupplier, setNewSupplier] = useState({ name: '', country: '', specialties: '', certifications: '', contact: '' });

  // Computed
  const allCountries = [...new Set(suppliers.map(s => s.country))];
  const allCertifications = [...new Set(suppliers.flatMap(s => s.certifications.map(c => c.name)))];

  const filteredSuppliers = suppliers.filter(s => {
    const search = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.specialties.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    const country = countryFilter.length === 0 || countryFilter.includes(s.country);
    const cert = certFilter.length === 0 || s.certifications.some(c => certFilter.includes(c.name));
    const service = serviceFilter.length === 0 || (s.services && s.services.some(svc => serviceFilter.includes(svc)));
    return search && country && cert && service;
  });

  const filteredIngredients = ingredients.filter(ing => {
    const search = ing.name.toLowerCase().includes(searchQuery.toLowerCase()) || ing.internalSku.toLowerCase().includes(searchQuery.toLowerCase());
    const cat = ingredientCategoryFilter.length === 0 || ingredientCategoryFilter.includes(ing.category);
    const allergen = ingredientAllergenFilter.length === 0 || ing.allergens.some(a => ingredientAllergenFilter.includes(a)) || (ingredientAllergenFilter.includes('Geen') && ing.allergens.length === 0);
    const cultivation = cultivationTypeFilter.length === 0 || cultivationTypeFilter.includes(ing.cultivationType);
    return search && cat && allergen && cultivation;
  });

  const groupedRequests = requests.filter(r => showArchived ? r.archived : !r.archived).filter(r => r.supplier.toLowerCase().includes(searchQuery.toLowerCase()) || r.ingredient.toLowerCase().includes(searchQuery.toLowerCase()) || r.project.toLowerCase().includes(searchQuery.toLowerCase())).reduce((acc, req) => { if (!acc[req.project]) acc[req.project] = []; acc[req.project].push(req); return acc; }, {});

  const stats = { totalRequests: requests.filter(r => !r.archived).length, pendingRequests: requests.filter(r => r.status === 'pending' && !r.archived).length, approvedRequests: requests.filter(r => r.status === 'approved' && !r.archived).length, totalSuppliers: suppliers.length };

  // Handlers
  const toggleProject = (p) => setExpandedProjects(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  const updateRequestStatus = (id, status) => {
    if (status === 'rejected') {
      handleStartReject(id);
    } else {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    }
  };
  const toggleRequestField = (id, field) => setRequests(prev => prev.map(r => r.id === id ? { ...r, [field]: !r[field] } : r));
  const archiveRequest = (id) => setRequests(prev => prev.map(r => r.id === id ? { ...r, archived: true } : r));
  const deleteRequest = (id) => setRequests(prev => prev.filter(r => r.id !== id));

  const handleAddRequests = () => {
    // Create project if it doesn't exist
    const existingProject = projects.find(p => p.name === newRequest.project);
    if (!existingProject && newRequest.project) {
      const newProject = {
        id: Date.now(),
        name: newRequest.project,
        startDate: newRequest.startDate,
        endDate: newRequest.endDate || null,
        archived: false
      };
      setProjects(prev => [...prev, newProject]);
    } else if (existingProject && newRequest.endDate) {
      // Update end date if provided and project exists
      setProjects(prev => prev.map(p => p.name === newRequest.project ? { ...p, endDate: newRequest.endDate } : p));
    }
    
    const reqs = newRequest.selectedSuppliers.map(supplierId => {
      const sup = suppliers.find(s => s.id === supplierId);
      return { id: Date.now() + Math.random(), project: newRequest.project, supplierId, supplier: sup.name, ingredient: newRequest.ingredient, price: newRequest.price ? parseFloat(newRequest.price) : null, moqAmount: newRequest.moqAmount ? parseInt(newRequest.moqAmount) : null, moqUnit: newRequest.moqUnit, leadTimeAmount: newRequest.leadTimeAmount ? parseInt(newRequest.leadTimeAmount) : null, leadTimeUnit: newRequest.leadTimeUnit, bbd: null, responseReceived: false, specReceived: false, sampleReceived: false, notes: newRequest.notes, status: 'pending', createdAt: new Date().toISOString().split('T')[0], archived: false };
    });
    setRequests(prev => [...prev, ...reqs]);
    setNewRequest({ project: '', selectedSuppliers: [], ingredient: '', price: '', moqAmount: '', moqUnit: 'KG', leadTimeAmount: '', leadTimeUnit: 'weken', notes: '', startDate: new Date().toISOString().split('T')[0], endDate: '' });
    setIngredientSearchQuery('');
    setActiveTab('rfq');
  };

  const handleStartNewRow = (project) => { setNewRowProject(project); setNewRowData({ supplierId: null, ingredient: '', price: '', moqAmount: '', moqUnit: 'KG', leadTimeAmount: '', leadTimeUnit: 'weken', bbd: null }); };
  const handleSaveNewRow = () => {
    if (!newRowData.supplierId || !newRowData.ingredient) return;
    const sup = suppliers.find(s => s.id === newRowData.supplierId);
    setRequests(prev => [...prev, { id: Date.now(), project: newRowProject, supplierId: newRowData.supplierId, supplier: sup.name, ingredient: newRowData.ingredient, price: newRowData.price ? parseFloat(newRowData.price) : null, moqAmount: newRowData.moqAmount ? parseInt(newRowData.moqAmount) : null, moqUnit: newRowData.moqUnit, leadTimeAmount: newRowData.leadTimeAmount ? parseInt(newRowData.leadTimeAmount) : null, leadTimeUnit: newRowData.leadTimeUnit, bbd: newRowData.bbd || null, responseReceived: false, specReceived: false, sampleReceived: false, notes: '', status: 'pending', createdAt: new Date().toISOString().split('T')[0], archived: false }]);
    setNewRowProject(null); setNewRowData(null);
  };

  const openRequestDetail = (req) => { setSelectedRequest(req); setEditingRequestData({ ...req }); };
  const saveRequestChanges = () => {
    setRequests(prev => prev.map(r => r.id === selectedRequest.id ? { ...editingRequestData, price: editingRequestData.price ? parseFloat(editingRequestData.price) : null, moqAmount: editingRequestData.moqAmount ? parseInt(editingRequestData.moqAmount) : null, leadTimeAmount: editingRequestData.leadTimeAmount ? parseInt(editingRequestData.leadTimeAmount) : null } : r));
    setSelectedRequest(null); setEditingRequestData(null);
  };

  // Note handlers
  const handleAddNote = (supplierId) => {
    if (!newNote.trim()) return;
    const ts = new Date().toLocaleString('nl-NL', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');
    const note = { id: Date.now(), text: newNote, author: currentUser.name, timestamp: ts };
    setSuppliers(prev => prev.map(s => s.id === supplierId ? { ...s, notes: [note, ...s.notes] } : s));
    setSelectedSupplier(prev => ({ ...prev, notes: [note, ...prev.notes] }));
    setNewNote('');
  };
  const handleDeleteNote = (supplierId, noteId) => { setSuppliers(prev => prev.map(s => s.id === supplierId ? { ...s, notes: s.notes.filter(n => n.id !== noteId) } : s)); setSelectedSupplier(prev => ({ ...prev, notes: prev.notes.filter(n => n.id !== noteId) })); };
  const handleSaveEditNote = (supplierId, noteId) => {
    const ts = new Date().toLocaleString('nl-NL', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '') + ' (edited)';
    setSuppliers(prev => prev.map(s => s.id === supplierId ? { ...s, notes: s.notes.map(n => n.id === noteId ? { ...n, text: editingNoteText, timestamp: ts } : n) } : s));
    setSelectedSupplier(prev => ({ ...prev, notes: prev.notes.map(n => n.id === noteId ? { ...n, text: editingNoteText, timestamp: ts } : n) }));
    setEditingNote(null); setEditingNoteText('');
  };

  const handleSaveEditProduct = () => {
    if (!editingProduct || !editingProductData) return;
    const { supplierId, productId } = editingProduct;
    setSuppliers(prev => prev.map(s => s.id === supplierId ? { 
      ...s, 
      products: s.products.map(p => p.id === productId ? { 
        ...p, 
        name: editingProductData.name,
        sku: editingProductData.sku,
        price: editingProductData.price ? parseFloat(editingProductData.price) : null,
        moq: editingProductData.moq,
        category: editingProductData.category
      } : p) 
    } : s));
    if (selectedSupplier && selectedSupplier.id === supplierId) {
      setSelectedSupplier(prev => ({
        ...prev,
        products: prev.products.map(p => p.id === productId ? {
          ...p,
          name: editingProductData.name,
          sku: editingProductData.sku,
          price: editingProductData.price ? parseFloat(editingProductData.price) : null,
          moq: editingProductData.moq,
          category: editingProductData.category
        } : p)
      }));
    }
    setEditingProduct(null);
    setEditingProductData(null);
  };

  // Ingredient handlers
  const handleAddIngredient = () => {
    const ing = { id: Date.now(), name: newIngredient.name, category: newIngredient.category, internalSku: newIngredient.internalSku, origins: newIngredient.origins, allergens: newIngredient.allergens, packagingAmount: newIngredient.packagingAmount ? parseInt(newIngredient.packagingAmount) : null, packagingVolumeUnit: newIngredient.packagingVolumeUnit, packagingType: newIngredient.packagingType, shelfLifeAmount: newIngredient.shelfLifeAmount ? parseInt(newIngredient.shelfLifeAmount) : null, shelfLifeUnit: newIngredient.shelfLifeUnit, storageConditions: newIngredient.storageConditions, cultivationType: newIngredient.cultivationType, kosher: newIngredient.kosher, halal: newIngredient.halal, suppliers: [] };
    setIngredients(prev => [...prev, ing]);
    setNewIngredient({ name: '', category: '', internalSku: '', origins: [], allergens: [], packagingAmount: '', packagingVolumeUnit: 'KG', packagingType: 'Zakken', shelfLifeAmount: '', shelfLifeUnit: 'maanden', storageConditions: [], cultivationType: 'conventioneel', kosher: false, halal: false });
    setShowNewIngredientModal(false);
  };
  const handleDeleteIngredient = (id) => { setIngredients(prev => prev.filter(i => i.id !== id)); setSelectedIngredient(null); };
  const handleStartEditName = () => { setEditedName(selectedIngredient.name); setEditingIngredientName(true); };
  const handleSaveName = () => {
    setIngredients(prev => prev.map(i => i.id === selectedIngredient.id ? { ...i, name: editedName } : i));
    setSelectedIngredient(prev => ({ ...prev, name: editedName }));
    setEditingIngredientName(false);
  };
  const handleStartEditParams = () => { setEditedParams({ ...selectedIngredient }); setEditingIngredientParams(true); };
  const handleSaveParams = () => {
    setIngredients(prev => prev.map(i => i.id === selectedIngredient.id ? { ...i, ...editedParams } : i));
    setSelectedIngredient(prev => ({ ...prev, ...editedParams }));
    setEditingIngredientParams(false);
  };
  const getOtherSuppliersForIngredient = (ingredient) => {
    const linkedIds = ingredient.suppliers.map(s => s.supplierId);
    return suppliers.filter(s => !linkedIds.includes(s.id));
  };
  const handleAddSupplierToIngredient = () => {
    if (!newSupplierLink.supplierId) return;
    const sup = suppliers.find(s => s.id === newSupplierLink.supplierId);
    const link = { supplierId: newSupplierLink.supplierId, supplierName: sup.name, supplierSku: newSupplierLink.supplierSku, price: newSupplierLink.price ? parseFloat(newSupplierLink.price) : null, moq: newSupplierLink.moq, leadTime: newSupplierLink.leadTime, origin: newSupplierLink.origin };
    setIngredients(prev => prev.map(i => i.id === selectedIngredient.id ? { ...i, suppliers: [...i.suppliers, link] } : i));
    setSelectedIngredient(prev => ({ ...prev, suppliers: [...prev.suppliers, link] }));
    setNewSupplierLink({ supplierId: null, supplierSku: '', price: '', moq: '', leadTime: '', origin: '' });
    setShowAddSupplierToIngredient(false);
  };
  const handleRemoveSupplierFromIngredient = (supplierId) => {
    setIngredients(prev => prev.map(i => i.id === selectedIngredient.id ? { ...i, suppliers: i.suppliers.filter(s => s.supplierId !== supplierId) } : i));
    setSelectedIngredient(prev => ({ ...prev, suppliers: prev.suppliers.filter(s => s.supplierId !== supplierId) }));
  };

  // Supplier handlers
  const handleAddSupplier = () => {
    const sup = { id: Date.now(), name: newSupplier.name, country: newSupplier.country, city: '', website: '', description: '', specialties: newSupplier.specialties.split(',').map(s => s.trim()).filter(Boolean), services: [], certifications: newSupplier.certifications.split(',').map(c => ({ name: c.trim(), validUntil: '' })).filter(c => c.name), documents: [], contact: newSupplier.contact, contactPerson: '', phone: '', rating: 3, notes: [] };
    setSuppliers(prev => [...prev, sup]);
    setNewSupplier({ name: '', country: '', specialties: '', certifications: '', contact: '' });
    setShowNewSupplierModal(false);
  };

  const existingProjects = [...new Set(requests.map(r => r.project))];
  const getSupplierRequests = (supplierId) => requests.filter(r => r.supplierId === supplierId);
  const getSupplierProducts = (supplierId) => {
    const products = [];
    ingredients.forEach(ing => {
      const supplierLink = ing.suppliers.find(s => s.supplierId === supplierId);
      if (supplierLink) {
        products.push({ ingredientId: ing.id, ingredientName: ing.name, category: ing.category, ...supplierLink });
      }
    });
    return products;
  };
  const getProjectSupplierIds = (project) => requests.filter(r => r.project === project && !r.archived).map(r => r.supplierId);
  const getBestPrice = (ing) => { if (ing.suppliers.length === 0) return null; const prices = ing.suppliers.filter(s => s.price).map(s => s.price); return prices.length > 0 ? Math.min(...prices) : null; };

  // Check if a supplier product is linked to user's ingredient inventory
  const isProductLinked = (supplierId, productName) => {
    return ingredients.some(ing => 
      ing.name.toLowerCase() === productName.toLowerCase() && 
      ing.suppliers.some(s => s.supplierId === supplierId)
    );
  };
  
  // Get the ingredient that matches a product name (if exists in inventory)
  const getMatchingIngredient = (productName) => {
    return ingredients.find(ing => ing.name.toLowerCase() === productName.toLowerCase());
  };
  
  // Link a supplier product to an ingredient (creates ingredient if doesn't exist)
  const handleLinkProduct = (supplier, product) => {
    const existingIngredient = getMatchingIngredient(product.name);
    if (existingIngredient) {
      // Add supplier to existing ingredient
      setIngredients(prev => prev.map(ing => 
        ing.id === existingIngredient.id 
          ? { ...ing, suppliers: [...ing.suppliers, { supplierId: supplier.id, supplierName: supplier.name, supplierSku: product.sku, price: product.price, moq: product.moq, leadTime: product.leadTime, origin: product.origin }] }
          : ing
      ));
    } else {
      // Create new ingredient and link supplier
      const newIngredient = {
        id: Date.now(),
        name: product.name,
        category: product.category,
        internalSku: '',
        origins: [product.origin].filter(Boolean),
        allergens: [],
        packagingAmount: '',
        packagingVolumeUnit: 'KG',
        packagingType: '',
        shelfLifeAmount: '',
        shelfLifeUnit: 'maanden',
        storageConditions: [],
        cultivationType: 'conventioneel',
        kosher: false,
        halal: false,
        suppliers: [{ supplierId: supplier.id, supplierName: supplier.name, supplierSku: product.sku, price: product.price, moq: product.moq, leadTime: product.leadTime, origin: product.origin }]
      };
      setIngredients(prev => [...prev, newIngredient]);
    }
  };
  
  // Unlink a supplier from an ingredient
  const handleUnlinkProduct = (supplierId, productName) => {
    const ingredient = getMatchingIngredient(productName);
    if (ingredient) {
      setIngredients(prev => prev.map(ing => 
        ing.id === ingredient.id 
          ? { ...ing, suppliers: ing.suppliers.filter(s => s.supplierId !== supplierId) }
          : ing
      ));
    }
  };

  // Project helpers
  const getProject = (name) => projects.find(p => p.name === name);
  const getProjectRequests = (projectName) => requests.filter(r => r.project === projectName && !r.archived);
  const getProjectProgress = (projectName) => {
    const reqs = getProjectRequests(projectName);
    const withPrice = reqs.filter(r => r.price !== null).length;
    return { total: reqs.length, withPrice, pending: reqs.length - withPrice };
  };
  const getDaysUntilDue = (endDate) => {
    if (!endDate) return null;
    const end = new Date(endDate);
    const today = new Date();
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff;
  };
  const formatDate = (date) => date ? new Date(date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
  const formatShelfLife = (amount, unit) => {
    if (!amount) return '-';
    return `${amount} ${unit}`;
  };
  const formatPackaging = (amount, volumeUnit, packagingType) => {
    if (!amount) return '-';
    return `${amount} ${volumeUnit} ${packagingType || ''}`.trim();
  };
  const getStorageConditionLabel = (id) => {
    const option = storageConditionOptions.find(o => o.id === id);
    return option ? (option[language] || option.en) : id;
  };

  // Project handlers
  const handleArchiveProject = (projectName) => {
    setProjects(prev => prev.map(p => p.name === projectName ? { ...p, archived: true } : p));
    setRequests(prev => prev.map(r => r.project === projectName ? { ...r, archived: true } : r));
  };
  const handleUpdateProject = (projectName, updates) => {
    setProjects(prev => prev.map(p => p.name === projectName ? { ...p, ...updates } : p));
    setEditingProject(null);
  };

  // Task handlers
  const handleToggleTask = (taskId) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };
  const handleAddTask = (projectName) => {
    if (!newTaskText.trim()) return;
    const task = { id: Date.now(), text: newTaskText, project: projectName || null, dueDate: null, completed: false };
    setTasks(prev => [...prev, task]);
    setNewTaskText('');
    setNewTaskProject('');
  };
  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };
  const handleStartEditTask = (task) => {
    setEditingTask(task.id);
    setEditedTaskData({ ...task });
  };
  const handleSaveTask = () => {
    setTasks(prev => prev.map(t => t.id === editingTask ? { ...editedTaskData } : t));
    setEditingTask(null);
    setEditedTaskData({});
  };

  // Settings handlers
  const handleAddRejectionReason = () => {
    if (!newReasonText.trim()) return;
    setRejectionReasons(prev => [...prev, { id: Date.now(), text: newReasonText.trim() }]);
    setNewReasonText('');
  };
  const handleDeleteRejectionReason = (id) => {
    setRejectionReasons(prev => prev.filter(r => r.id !== id));
  };
  
  // Configurable options handlers
  const handleAddVolumeUnit = () => {
    if (!newVolumeUnit.trim()) return;
    setVolumeUnits(prev => [...prev, { id: Date.now(), name: newVolumeUnit.trim() }]);
    setNewVolumeUnit('');
  };
  const handleDeleteVolumeUnit = (id) => setVolumeUnits(prev => prev.filter(v => v.id !== id));
  const handleAddPackagingType = () => {
    if (!newPackagingType.trim()) return;
    setPackagingTypes(prev => [...prev, { id: Date.now(), name: newPackagingType.trim() }]);
    setNewPackagingType('');
  };
  const handleDeletePackagingType = (id) => setPackagingTypes(prev => prev.filter(p => p.id !== id));
  const handleAddShelfLifeUnit = () => {
    if (!newShelfLifeUnit.trim()) return;
    setShelfLifeUnits(prev => [...prev, { id: Date.now(), name: newShelfLifeUnit.trim().toLowerCase(), nl: newShelfLifeUnit.trim(), en: newShelfLifeUnit.trim() }]);
    setNewShelfLifeUnit('');
  };
  const handleDeleteShelfLifeUnit = (id) => setShelfLifeUnits(prev => prev.filter(s => s.id !== id));
  
  const handleInviteUser = () => {
    if (!inviteEmail.trim()) return;
    const newMember = { id: Date.now(), name: inviteEmail.split('@')[0], email: inviteEmail, role: inviteRole, lastActive: '-', avatar: inviteEmail.substring(0, 2).toUpperCase() };
    setTeamMembers(prev => [...prev, newMember]);
    setInviteEmail('');
    setInviteRole('member');
  };
  const handleRemoveTeamMember = (id) => {
    setTeamMembers(prev => prev.filter(m => m.id !== id));
  };
  const handleUpdateMemberRole = (id, role) => {
    setTeamMembers(prev => prev.map(m => m.id === id ? { ...m, role } : m));
  };

  // Rejection flow
  const handleStartReject = (requestId) => {
    setRejectingRequestId(requestId);
    setSelectedRejectReason('');
    setCustomRejectReason('');
    setShowRejectModal(true);
  };
  const handleConfirmReject = () => {
    const reason = selectedRejectReason === 'other' ? customRejectReason : rejectionReasons.find(r => r.id === parseInt(selectedRejectReason))?.text || '';
    setRequests(prev => prev.map(r => r.id === rejectingRequestId ? { ...r, status: 'rejected', rejectionReason: reason } : r));
    setShowRejectModal(false);
    setRejectingRequestId(null);
  };

  const navItems = [
    { id: 'dashboard', icon: Home, label: t.dashboard },
    { id: 'rfq', icon: FileText, label: t.requests },
    { id: 'tasks', icon: CheckSquare, label: t.tasks },
    { id: 'ingredients', icon: Beaker, label: t.ingredients },
    { id: 'suppliers', icon: Building2, label: t.suppliers },
    { id: 'discovery', icon: Globe, label: t.discovery },
    { id: 'settings', icon: Settings, label: t.settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Always visible */}
      <aside className={`fixed left-0 top-0 h-full bg-gray-900 text-white flex flex-col transition-all duration-300 z-50 ${sidebarCollapsed ? 'w-16' : 'w-56'}`}>
        <div className={`h-14 flex items-center border-b border-gray-800 ${sidebarCollapsed ? 'justify-center px-2' : 'px-4'}`}>
          {sidebarCollapsed ? (
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center font-bold text-sm">N</div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center font-bold text-sm">N</div>
              <span className="font-semibold text-lg">Nutrada</span>
            </div>
          )}
        </div>
        <nav className="flex-1 py-4">
          <ul className="space-y-1 px-2">
            {navItems.map(item => (
              <li key={item.id}>
                <button 
                  onClick={() => { setActiveTab(item.id); setSelectedSupplier(null); setSelectedIngredient(null); }} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeTab === item.id ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'} ${sidebarCollapsed ? 'justify-center' : ''}`} 
                  title={sidebarCollapsed ? item.label : ''}
                >
                  <item.icon size={20} />
                  {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-gray-800 p-2">
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className={`w-full flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg ${sidebarCollapsed ? 'justify-center' : ''}`}>
            {sidebarCollapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /><span className="text-sm">{t.collapse}</span></>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-56'}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder={t.search} className="w-80 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setShowLanguageMenu(!showLanguageMenu)} className="flex items-center gap-1.5 px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium">
                <span className="text-lg">{language === 'nl' ? '🇳🇱' : language === 'en' ? '🇬🇧' : '🇩🇪'}</span>
                <ChevronDown size={14} />
              </button>
              {showLanguageMenu && (
                <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50 min-w-[120px]">
                  <button onClick={() => { setLanguage('nl'); setShowLanguageMenu(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 ${language === 'nl' ? 'bg-green-50 text-green-700' : 'text-gray-700'}`}>
                    <span className="text-lg">🇳🇱</span> Nederlands
                  </button>
                  <button onClick={() => { setLanguage('en'); setShowLanguageMenu(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 ${language === 'en' ? 'bg-green-50 text-green-700' : 'text-gray-700'}`}>
                    <span className="text-lg">🇬🇧</span> English
                  </button>
                  <button onClick={() => { setLanguage('de'); setShowLanguageMenu(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 ${language === 'de' ? 'bg-green-50 text-green-700' : 'text-gray-700'}`}>
                    <span className="text-lg">🇩🇪</span> Deutsch
                  </button>
                </div>
              )}
            </div>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"><HelpCircle size={20} /></button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg relative"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <div className="h-6 w-px bg-gray-200"></div>
            <button onClick={() => { setActiveTab('settings'); setSettingsTab('account'); }} className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2 py-1">
              <span className="text-sm font-medium text-gray-700">{userProfile.name}</span>
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">{currentUser.initials}</div>
            </button>
          </div>
        </header>

        <div className="p-6">
          {/* Dashboard */}
          {activeTab === 'dashboard' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{t.dashboard}</h1>
                <p className="text-gray-500 mt-1">{t.welcomeBack}</p>
              </div>

              {/* Main 4-Card Row */}
              <div className="grid grid-cols-4 gap-4">
                {/* Tutorial Card */}
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl shadow-sm p-5 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <HelpCircle size={18} />
                    </div>
                    <h3 className="font-medium">{t.tutorial}</h3>
                  </div>
                  <p className="text-sm text-green-100 mb-4">{t.tutorialWelcomeDesc}</p>
                  <div className="space-y-2">
                    <a href="https://www.youtube.com/watch?v=example" target="_blank" rel="noopener noreferrer" className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                      {t.watchVideo}
                    </a>
                    <button onClick={() => { setTutorialStep(0); setShowTutorial(true); }} className="w-full py-2 bg-white text-green-700 hover:bg-green-50 rounded-lg text-sm font-medium transition-colors">
                      {t.startTutorial} →
                    </button>
                  </div>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <h3 className="text-sm font-medium text-gray-500 mb-4">{t.quickActions}</h3>
                  <div className="space-y-2">
                    <button onClick={() => { setActiveTab('rfq'); setRfqShowWizard(true); setRfqStep(1); }} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors">
                      <Plus size={16} className="text-gray-400" />
                      {t.newRequest}
                    </button>
                    <button onClick={() => setShowNewSupplierModal(true)} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors">
                      <Plus size={16} className="text-gray-400" />
                      {t.addNewSupplier}
                    </button>
                    <button onClick={() => setShowNewIngredientModal(true)} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors">
                      <Plus size={16} className="text-gray-400" />
                      {t.addNewIngredient}
                    </button>
                    <button onClick={() => setActiveTab('discovery')} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors">
                      <Globe size={16} className="text-gray-400" />
                      {t.discoverSuppliers}
                    </button>
                  </div>
                </div>

                {/* Projects Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-sm font-medium text-gray-500">{t.projects}</h3>
                    <button onClick={() => setActiveTab('rfq')} className="text-xs text-green-600 hover:text-green-700 font-medium">{t.viewAll}</button>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {projects.filter(p => !p.archived).slice(0, 3).map(project => {
                      const progress = getProjectProgress(project.name);
                      return (
                        <div key={project.id} className="px-4 py-2.5 hover:bg-gray-50">
                          <p className="text-sm font-medium text-gray-900 truncate">{project.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 h-1 bg-gray-100 rounded-full">
                              <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress.total > 0 ? (progress.withPrice / progress.total) * 100 : 0}%` }}></div>
                            </div>
                            <span className="text-xs text-gray-400">{progress.withPrice}/{progress.total}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tasks Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-sm font-medium text-gray-500">{t.myTasks}</h3>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">{tasks.filter(t => !t.completed).length} open</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {tasks.filter(t => !t.completed).slice(0, 3).map(task => (
                      <div key={task.id} className="px-4 py-2.5 flex items-center gap-2 hover:bg-gray-50">
                        <button onClick={() => handleToggleTask(task.id)} className="w-4 h-4 rounded border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 flex-shrink-0 cursor-pointer transition-colors"></button>
                        <p className="text-sm text-gray-700 truncate flex-1">{task.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100">
                    <button onClick={() => setActiveTab('rfq')} className="text-xs text-green-600 hover:text-green-700 font-medium">{t.viewAll} →</button>
                  </div>
                </div>
              </div>

              {/* Analytics & Charts Row */}
              <div className="grid grid-cols-3 gap-6">
                {/* Combined Analytics + Chart Card */}
                <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  {/* Stats Row */}
                  <div className="grid grid-cols-4 divide-x divide-gray-100 border-b border-gray-100">
                    <div className="p-4 text-center">
                      <p className="text-2xl font-semibold text-gray-900">{stats.totalRequests}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.totalRequests}</p>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-2xl font-semibold text-orange-600">{stats.pendingRequests}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.pending}</p>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-2xl font-semibold text-green-600">{stats.approvedRequests}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.approved}</p>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-2xl font-semibold text-purple-600">{stats.totalSuppliers}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.suppliersLabel}</p>
                    </div>
                  </div>
                  {/* Chart */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">{t.requestsOverTime}</h3>
                      <span className="text-xs text-gray-400">{t.last6Months}</span>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                      <AreaChart data={requestsOverTime}><defs><linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#008060" stopOpacity={0.1}/><stop offset="95%" stopColor="#008060" stopOpacity={0}/></linearGradient><linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#5c6ac4" stopOpacity={0.1}/><stop offset="95%" stopColor="#5c6ac4" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} /><Tooltip /><Area type="monotone" dataKey="requests" stroke="#008060" strokeWidth={2} fill="url(#colorReq)" name={t.totalRequests} /><Area type="monotone" dataKey="approved" stroke="#5c6ac4" strokeWidth={2} fill="url(#colorApproved)" name={t.approved} /></AreaChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-6 mt-2">
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-600"></div><span className="text-xs text-gray-600">{t.totalRequests}</span></div>
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-indigo-500"></div><span className="text-xs text-gray-600">{t.approved}</span></div>
                    </div>
                  </div>
                </div>
                {/* Suppliers by Country */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">{t.suppliersByCountry}</h3><p className="text-sm text-gray-500 mb-4">{t.distribution}</p>
                  <ResponsiveContainer width="100%" height={140}><RechartsPie><Pie data={suppliersByCountry} cx="50%" cy="50%" innerRadius={40} outerRadius={55} paddingAngle={3} dataKey="value">{suppliersByCountry.map((entry, i) => <Cell key={i} fill={entry.color} />)}</Pie><Tooltip /></RechartsPie></ResponsiveContainer>
                  <div className="flex flex-wrap gap-3 mt-2 justify-center">{suppliersByCountry.map((item, i) => <div key={i} className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div><span className="text-xs text-gray-600">{t[item.key]}</span></div>)}</div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-4 gap-6">
                {/* Discover New Suppliers */}
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-5 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Star size={20} />
                    <h3 className="font-semibold">{t.discoverNewSuppliers}</h3>
                  </div>
                  <div className="space-y-2 mb-4">
                    {featuredSuppliers.slice(0, 3).map(sup => (
                      <div key={sup.id} className="flex items-center justify-between bg-white/10 rounded-lg px-3 py-2">
                        <div>
                          <p className="text-sm font-medium">{sup.name}</p>
                          <p className="text-xs text-green-100">{sup.specialty}</p>
                        </div>
                        {sup.isNew && <span className="px-2 py-0.5 bg-yellow-400 text-yellow-900 text-xs rounded-full font-medium">Nieuw</span>}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setActiveTab('discovery')} className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium">{t.viewInDiscovery}</button>
                </div>

                {/* AI Insights */}
                <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl p-5 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93L12 22"/><path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.58 3.25 3.93"/><circle cx="12" cy="6" r="1"/></svg>
                    <h3 className="font-semibold">{t.aiInsights}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white/10 rounded-lg px-3 py-2">
                      <p className="text-xs text-purple-200 mb-1">{t.topRejectionReason}</p>
                      <p className="text-sm font-medium">{rejectionReasons[0]?.text || '-'}</p>
                      <p className="text-xs text-purple-200 mt-1">{requests.filter(r => r.status === 'rejected').length} {language === 'nl' ? 'afgewezen' : language === 'en' ? 'rejected' : 'abgelehnt'}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg px-3 py-2">
                      <p className="text-xs text-purple-200 mb-1">{t.priceOpportunity}</p>
                      <p className="text-sm font-medium">{language === 'nl' ? 'AsiaPro Ltd biedt 33% lagere prijzen' : language === 'en' ? 'AsiaPro Ltd offers 33% lower prices' : 'AsiaPro Ltd bietet 33% niedrigere Preise'}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg px-3 py-2">
                      <p className="text-xs text-purple-200 mb-1">{t.aiSuggestion}</p>
                      <p className="text-sm font-medium">{language === 'nl' ? '2 aanvragen wachten >7 dagen' : language === 'en' ? '2 requests waiting >7 days' : '2 Anfragen warten >7 Tage'}</p>
                    </div>
                  </div>
                </div>

                {/* Top Categories */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">{t.topCategories}</h3>
                  <div className="space-y-3">{categoryData.map((cat, i) => <div key={i}><div className="flex justify-between mb-1"><span className="text-sm text-gray-700">{cat.category}</span><span className="text-sm text-gray-500">{cat.count}</span></div><div className="h-1.5 bg-gray-100 rounded-full"><div className="h-full bg-green-500 rounded-full" style={{ width: `${(cat.count / 15) * 100}%` }}></div></div></div>)}</div>
                </div>

                {/* Recent Requests */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex justify-between"><h3 className="font-semibold text-gray-900">{t.recentRequests}</h3><button onClick={() => setActiveTab('rfq')} className="text-sm text-green-600 hover:text-green-700 font-medium">{t.viewAll}</button></div>
                  <div className="divide-y divide-gray-100">{requests.filter(r => !r.archived).slice(0, 3).map(req => <div key={req.id} className="px-5 py-3 flex items-center justify-between hover:bg-gray-50"><div className="flex items-center gap-3"><div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center"><Package size={16} className="text-gray-500" /></div><div><p className="text-sm font-medium text-gray-900">{req.ingredient}</p><p className="text-xs text-gray-500">{req.supplier}</p></div></div><StatusBadge status={req.status} t={t} /></div>)}</div>
                </div>
              </div>
            </div>
          )}

          {/* RFQ Tab */}
          {activeTab === 'rfq' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              {/* RFQ Overview (Requests list) */}
              {!rfqShowWizard && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-semibold text-gray-900">{t.requests}</h1>
                      <p className="text-gray-500 mt-1">{t.manageRequests}</p>
                    </div>
                    <button 
                      onClick={() => { setRfqShowWizard(true); setRfqStep(1); }} 
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 shadow-sm"
                    >
                      <Plus size={18} />{t.newRequest}
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" placeholder={t.searchPlaceholder} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <button onClick={() => setShowArchived(!showArchived)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${showArchived ? 'bg-gray-200 text-gray-700' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                      <Archive size={16} />{showArchived ? t.showActive : t.archive}
                    </button>
                  </div>
                  <div className="space-y-4">
                    {Object.entries(groupedRequests).map(([projectName, reqs]) => {
                      const project = getProject(projectName);
                      const daysUntil = project ? getDaysUntilDue(project.endDate) : null;
                      return (
                        <div key={projectName} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                          <div className="px-5 py-3 flex items-center justify-between bg-gray-50 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                              <button onClick={() => toggleProject(projectName)} className="flex items-center gap-2">
                                {expandedProjects.includes(projectName) ? <ChevronDown size={18} className="text-gray-400" /> : <ChevronRight size={18} className="text-gray-400" />}
                                <h3 className="font-medium text-gray-900">{projectName}</h3>
                                <span className="px-2 py-0.5 bg-gray-200 text-gray-600 text-xs font-medium rounded-full">{reqs.length}</span>
                              </button>
                              {project && (
                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                  <span className="flex items-center gap-1"><Calendar size={12} />{formatDate(project.startDate)}</span>
                                  {project.endDate && (
                                    <>
                                      <span>→</span>
                                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded ${daysUntil !== null && daysUntil < 0 ? 'bg-red-100 text-red-700' : daysUntil !== null && daysUntil <= 7 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                                        <Calendar size={12} />{formatDate(project.endDate)}
                                        {daysUntil !== null && daysUntil < 0 && <span className="ml-1">({t.overdue})</span>}
                                      </span>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button onClick={() => { setEditingProject(projectName); setEditedProjectData(project || { name: projectName, startDate: new Date().toISOString().split('T')[0], endDate: '' }); }} className="p-1.5 hover:bg-gray-200 rounded-lg" title={t.editProject}><Edit2 size={14} className="text-gray-400" /></button>
                              <button onClick={() => handleArchiveProject(projectName)} className="p-1.5 hover:bg-gray-200 rounded-lg" title={t.archiveProject}><Archive size={14} className="text-gray-400" /></button>
                              <button onClick={() => handleStartNewRow(projectName)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium"><Plus size={16} />{t.addSupplier}</button>
                            </div>
                          </div>
                          {expandedProjects.includes(projectName) && (
                            <div className="overflow-x-auto">
                              <table className="w-full">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                  <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                                    <th className="px-5 py-3">{t.supplier}</th>
                                    <th className="px-5 py-3">{t.ingredient}</th>
                                    <th className="px-5 py-3">{t.pricePerKg}</th>
                                    <th className="px-5 py-3">{t.moq}</th>
                                    <th className="px-5 py-3">{t.leadTime}</th>
                                    <th className="px-5 py-3">{t.bbd}</th>
                                    <th className="px-5 py-3">{t.progress}</th>
                                    <th className="px-5 py-3">{t.status}</th>
                                    <th className="px-5 py-3"></th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                  {reqs.map(req => (
                                    <tr key={req.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => openRequestDetail(req)}>
                                      <td className="px-5 py-3">
                                        <div className="flex items-center gap-2">
                                          <button onClick={(e) => { e.stopPropagation(); setSelectedSupplier(suppliers.find(s => s.id === req.supplierId)); setSupplierTab('description'); }} className="text-sm font-medium text-gray-900 hover:text-green-600">{req.supplier}</button>
                                          {req.sentMethod && (
                                            <span className="group relative">
                                              {req.sentMethod === 'email' && <Mail size={14} className="text-blue-500" />}
                                              {req.sentMethod === 'manual' && <CheckSquare size={14} className="text-green-500" />}
                                              {req.sentMethod === 'copy' && <Clipboard size={14} className="text-purple-500" />}
                                              <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-1 text-xs text-white bg-gray-800 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                                {req.sentMethod === 'email' && t.rfqSentViaEmail}
                                                {req.sentMethod === 'manual' && t.rfqSentManually}
                                                {req.sentMethod === 'copy' && t.rfqSentViaCopy}
                                              </span>
                                            </span>
                                          )}
                                        </div>
                                      </td>
                                      <td className="px-5 py-3 text-sm text-gray-600">{req.ingredient}</td>
                                      <td className="px-5 py-3 text-sm text-gray-600 font-mono">{formatPrice(req.price)}</td>
                                      <td className="px-5 py-3 text-sm text-gray-600">{req.moqAmount ? `${req.moqAmount} ${req.moqUnit}` : '-'}</td>
                                      <td className="px-5 py-3 text-sm text-gray-600">{formatLeadTime(req.leadTimeAmount, req.leadTimeUnit, t)}</td>
                                      <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}><input type="date" value={req.bbd || ''} onChange={(e) => setRequests(prev => prev.map(r => r.id === req.id ? { ...r, bbd: e.target.value || null } : r))} className="px-2 py-1 border border-gray-200 rounded text-sm text-gray-600" /></td>
                                      <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}><div className="flex gap-3"><button onClick={() => toggleRequestField(req.id, 'responseReceived')}><CheckIndicator checked={req.responseReceived} label={t.response} /></button><button onClick={() => toggleRequestField(req.id, 'specReceived')}><CheckIndicator checked={req.specReceived} label={t.spec} /></button><button onClick={() => toggleRequestField(req.id, 'sampleReceived')}><CheckIndicator checked={req.sampleReceived} label={t.sample} /></button></div></td>
                                      <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}><StatusDropdown status={req.status} onChange={(s) => updateRequestStatus(req.id, s)} t={t} /></td>
                                      <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}><div className="flex items-center gap-0.5"><button onClick={() => openRequestDetail(req)} className="p-1.5 hover:bg-gray-100 rounded-lg" title={t.editRequest}><Edit2 size={16} className="text-gray-400" /></button><button onClick={() => archiveRequest(req.id)} className="p-1.5 hover:bg-gray-100 rounded-lg"><Archive size={16} className="text-gray-400" /></button><button onClick={() => deleteRequest(req.id)} className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 size={16} className="text-gray-400" /></button></div></td>
                                    </tr>
                                  ))}
                                  {newRowProject === projectName && newRowData && (
                                    <tr className="bg-green-50/50">
                                      <td className="px-5 py-2"><SingleSupplierDropdown options={suppliers} selected={newRowData.supplierId} onChange={(id) => setNewRowData({ ...newRowData, supplierId: id })} placeholder={t.supplier} excludeIds={getProjectSupplierIds(projectName)} /></td>
                                      <td className="px-5 py-2"><input type="text" value={newRowData.ingredient} onChange={(e) => setNewRowData({ ...newRowData, ingredient: e.target.value })} placeholder={t.ingredient} className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm" /></td>
                                      <td className="px-5 py-2"><div className="relative"><span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">€</span><input type="number" step="0.01" value={newRowData.price} onChange={(e) => setNewRowData({ ...newRowData, price: e.target.value })} className="w-20 pl-5 pr-2 py-1.5 border border-gray-300 rounded text-sm" /></div></td>
                                      <td className="px-5 py-2"><div className="flex gap-1"><input type="number" value={newRowData.moqAmount} onChange={(e) => setNewRowData({ ...newRowData, moqAmount: e.target.value })} className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm" /><select value={newRowData.moqUnit} onChange={(e) => setNewRowData({ ...newRowData, moqUnit: e.target.value })} className="px-1 py-1.5 border border-gray-300 rounded text-sm"><option>KG</option><option>L</option><option>LBS</option></select></div></td>
                                      <td className="px-5 py-2"><div className="flex gap-1"><input type="number" value={newRowData.leadTimeAmount} onChange={(e) => setNewRowData({ ...newRowData, leadTimeAmount: e.target.value })} className="w-12 px-2 py-1.5 border border-gray-300 rounded text-sm" /><select value={newRowData.leadTimeUnit} onChange={(e) => setNewRowData({ ...newRowData, leadTimeUnit: e.target.value })} className="px-1 py-1.5 border border-gray-300 rounded text-sm"><option value="dagen">{t.days}</option><option value="weken">{t.weeks}</option><option value="maanden">{t.months}</option></select></div></td>
                                      <td className="px-5 py-2"><input type="date" value={newRowData.bbd || ''} onChange={(e) => setNewRowData({ ...newRowData, bbd: e.target.value || null })} className="px-2 py-1.5 border border-gray-300 rounded text-sm" /></td>
                                      <td className="px-5 py-2"></td><td className="px-5 py-2"></td>
                                      <td className="px-5 py-2"><div className="flex gap-1"><button onClick={handleSaveNewRow} className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700"><Check size={14} /></button><button onClick={() => { setNewRowProject(null); setNewRowData(null); }} className="p-1.5 bg-gray-200 text-gray-600 rounded hover:bg-gray-300"><X size={14} /></button></div></td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {Object.keys(groupedRequests).length === 0 && (
                      <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
                        <FileText size={24} className="text-gray-300 mx-auto mb-3" />
                        <h3 className="font-medium text-gray-900 mb-1">{t.noRequestsFound}</h3>
                        <p className="text-sm text-gray-500 mb-4">{showArchived ? t.noArchivedRequests : t.startAddingRequest}</p>
                        <button 
                          onClick={() => { setRfqShowWizard(true); setRfqStep(1); }} 
                          className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                        >
                          <Plus size={18} />{t.newRequest}
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* RFQ Wizard */}
              {rfqShowWizard && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <button 
                        onClick={() => setRfqShowWizard(false)} 
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2"
                      >
                        <ArrowLeft size={16} /> {t.rfqBack}
                      </button>
                      <h1 className="text-2xl font-semibold text-gray-900">{t.rfqWizard}</h1>
                      <p className="text-gray-500 mt-1">{t.rfqDescription}</p>
                    </div>
                  </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-between max-w-2xl overflow-x-auto">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center flex-shrink-0">
                    <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full font-semibold text-sm ${rfqStep >= step ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      {rfqStep > step ? <Check size={18} /> : step}
                    </div>
                    <span className={`ml-2 text-xs sm:text-sm font-medium hidden sm:inline ${rfqStep >= step ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step === 1 ? t.rfqStep1 : step === 2 ? t.rfqStep2 : step === 3 ? t.rfqStep3 : t.rfqStep4}
                    </span>
                    {step < 4 && <div className={`w-6 sm:w-12 h-0.5 mx-2 sm:mx-4 ${rfqStep > step ? 'bg-green-600' : 'bg-gray-200'}`} />}
                  </div>
                ))}
              </div>

              {/* Step 1: Project */}
              {rfqStep === 1 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.rfqStep1}</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.rfqProjectName} *</label>
                      <input
                        type="text"
                        value={rfqProject.name}
                        onChange={(e) => setRfqProject({ ...rfqProject, name: e.target.value })}
                        placeholder={t.rfqProjectNamePlaceholder}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {t.rfqDeadline} <span className="text-gray-400 font-normal">({t.rfqDeadlineOptional})</span>
                      </label>
                      <input
                        type="date"
                        value={rfqProject.deadline}
                        onChange={(e) => setRfqProject({ ...rfqProject, deadline: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end mt-6">
                    <button
                      onClick={() => rfqProject.name && setRfqStep(2)}
                      disabled={!rfqProject.name}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {t.rfqNext} <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Ingredients */}
              {rfqStep === 2 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.rfqStep2}</h2>
                  
                  {/* Added Ingredients List */}
                  {rfqIngredients.length > 0 && (
                    <div className="space-y-3 mb-4">
                      {rfqIngredients.map((item, index) => {
                        const dbIngredient = ingredients.find(i => i.id === item.ingredientId);
                        const supplierCount = dbIngredient?.suppliers?.length || 0;
                        return (
                          <div key={item.ingredientId} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-medium text-gray-900">{item.name}</h3>
                                {supplierCount > 0 ? (
                                  <span className="text-xs text-green-600">{supplierCount} {t.rfqSuppliersInNetwork}</span>
                                ) : (
                                  <span className="text-xs text-gray-400">{t.rfqNoSuppliersInNetwork}</span>
                                )}
                              </div>
                              <button onClick={() => setRfqIngredients(rfqIngredients.filter((_, i) => i !== index))} className="p-1 hover:bg-red-50 rounded">
                                <Trash2 size={16} className="text-gray-400 hover:text-red-500" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">{t.rfqVolume}</label>
                                <div className="flex gap-2">
                                  <input
                                    type="number"
                                    value={item.volume}
                                    onChange={(e) => {
                                      const updated = [...rfqIngredients];
                                      updated[index].volume = e.target.value;
                                      setRfqIngredients(updated);
                                    }}
                                    placeholder="5000"
                                    className="flex-1 px-3 py-1.5 border border-gray-300 rounded text-sm"
                                  />
                                  <span className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded text-sm">{t.rfqVolumeUnit}</span>
                                </div>
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">{t.rfqSpecs}</label>
                                <input
                                  type="text"
                                  value={item.specs}
                                  onChange={(e) => {
                                    const updated = [...rfqIngredients];
                                    updated[index].specs = e.target.value;
                                    setRfqIngredients(updated);
                                  }}
                                  placeholder={t.rfqSpecsPlaceholder}
                                  className="w-full px-3 py-1.5 border border-gray-300 rounded text-sm"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Add Ingredient Section */}
                  <div className={`border-2 border-dashed rounded-lg p-4 ${rfqIngredients.length > 0 ? 'border-gray-200 bg-gray-50' : 'border-green-300 bg-green-50'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Plus size={18} className={rfqIngredients.length > 0 ? 'text-gray-500' : 'text-green-600'} />
                      <span className={`text-sm font-medium ${rfqIngredients.length > 0 ? 'text-gray-700' : 'text-green-700'}`}>
                        {rfqIngredients.length > 0 ? t.rfqAddAnotherIngredient : t.rfqSelectIngredient}
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={rfqNewIngredientInput}
                        onChange={(e) => { setRfqNewIngredientInput(e.target.value); setRfqShowIngredientDropdown(true); }}
                        onFocus={() => setRfqShowIngredientDropdown(true)}
                        placeholder={t.rfqSelectIngredient}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                      />
                      {rfqShowIngredientDropdown && rfqNewIngredientInput && (
                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                          {ingredients.filter(ing => 
                            ing.name.toLowerCase().includes(rfqNewIngredientInput.toLowerCase()) &&
                            !rfqIngredients.find(ri => ri.ingredientId === ing.id)
                          ).map(ing => (
                            <button
                              key={ing.id}
                              onClick={() => {
                                setRfqIngredients([...rfqIngredients, { ingredientId: ing.id, name: ing.name, volume: '', specs: '', isNew: false }]);
                                setRfqNewIngredientInput('');
                                setRfqShowIngredientDropdown(false);
                              }}
                              className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center justify-between"
                            >
                              <span className="text-sm font-medium text-gray-900">{ing.name}</span>
                              <span className="text-xs text-green-600">{ing.suppliers.length} {t.rfqSuppliersInNetwork}</span>
                            </button>
                          ))}
                          {!ingredients.some(ing => ing.name.toLowerCase() === rfqNewIngredientInput.toLowerCase()) && rfqNewIngredientInput.length > 2 && (
                            <button
                              onClick={() => {
                                const newId = Date.now();
                                const newIng = {
                                  id: newId,
                                  name: rfqNewIngredientInput,
                                  category: '',
                                  internalSku: '',
                                  origins: [],
                                  allergens: [],
                                  suppliers: []
                                };
                                setIngredients([...ingredients, newIng]);
                                setRfqIngredients([...rfqIngredients, { ingredientId: newId, name: rfqNewIngredientInput, volume: '', specs: '', isNew: true }]);
                                setRfqNewIngredientInput('');
                                setRfqShowIngredientDropdown(false);
                              }}
                              className="w-full px-4 py-2.5 text-left hover:bg-green-50 border-t border-gray-100 flex items-center gap-2"
                            >
                              <Plus size={16} className="text-green-600" />
                              <span className="text-sm font-medium text-green-600">"{rfqNewIngredientInput}" {t.rfqNewIngredient}</span>
                              <span className="text-xs text-gray-400 ml-auto">{t.rfqAddToDatabase}</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {rfqIngredients.length === 0 && (
                    <div className="text-center py-4 text-gray-400 text-sm">
                      {t.rfqNoIngredients}
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <button onClick={() => setRfqStep(1)} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium flex items-center gap-2">
                      <ArrowLeft size={18} /> {t.rfqBack}
                    </button>
                    <button
                      onClick={() => rfqIngredients.length > 0 && setRfqStep(3)}
                      disabled={rfqIngredients.length === 0}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {t.rfqNext} <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Select Suppliers */}
              {rfqStep === 3 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.rfqSelectSuppliers}</h2>
                  
                  <div className="space-y-6">
                    {rfqIngredients.map((item) => {
                      const dbIngredient = ingredients.find(i => i.id === item.ingredientId);
                      const linkedSuppliers = dbIngredient?.suppliers || [];
                      const otherSuppliers = suppliers.filter(s => !linkedSuppliers.some(ls => ls.supplierId === s.id));
                      const selectedForThis = rfqSelectedSuppliers[item.ingredientId] || [];

                      return (
                        <div key={item.ingredientId} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h3 className="font-medium text-gray-900">{item.name}</h3>
                              <span className="text-xs text-gray-500">{item.volume} {t.rfqVolumeUnit} {item.specs && `· ${item.specs}`}</span>
                            </div>
                            <span className="text-sm text-green-600 font-medium">{selectedForThis.length} {t.rfqSelectedSuppliers}</span>
                          </div>

                          {/* Linked Suppliers */}
                          {linkedSuppliers.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-medium text-gray-500 uppercase mb-2">{t.linkedSuppliers}</p>
                              <div className="space-y-1">
                                {linkedSuppliers.map(ls => {
                                  const sup = suppliers.find(s => s.id === ls.supplierId);
                                  const isSelected = selectedForThis.includes(ls.supplierId);
                                  const moqNum = ls.moq ? parseInt(ls.moq.replace(/[^0-9]/g, '')) : null;
                                  const volumeNum = item.volume ? parseInt(item.volume) : null;
                                  const moqWarning = moqNum && volumeNum && volumeNum < moqNum;
                                  return (
                                    <label key={ls.supplierId} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${isSelected ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}>
                                      <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => {
                                          const updated = { ...rfqSelectedSuppliers };
                                          if (isSelected) {
                                            updated[item.ingredientId] = selectedForThis.filter(id => id !== ls.supplierId);
                                          } else {
                                            updated[item.ingredientId] = [...selectedForThis, ls.supplierId];
                                          }
                                          setRfqSelectedSuppliers(updated);
                                        }}
                                        className="w-4 h-4 text-green-600 border-gray-300 rounded"
                                      />
                                      <div className="flex-1">
                                        <span className="text-sm font-medium text-gray-900">{sup?.name}</span>
                                        <span className="text-xs text-gray-500 ml-2">{sup?.country}</span>
                                        {ls.moq && (
                                          <div className="flex items-center gap-2 mt-0.5">
                                            <span className="text-xs text-gray-500">MOQ: {ls.moq}</span>
                                            {moqWarning && (
                                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-orange-100 text-orange-700 text-xs rounded">
                                                <AlertTriangle size={10} />
                                                {t.rfqMoqWarning}
                                              </span>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                      {ls.price && <span className="text-sm text-gray-600">€{ls.price}/kg</span>}
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Other Suppliers */}
                          {otherSuppliers.length > 0 && (
                            <details className="group">
                              <summary className="text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700 list-none flex items-center gap-1">
                                <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
                                {t.rfqOtherSuppliers} ({otherSuppliers.length})
                              </summary>
                              <div className="mt-2 space-y-1">
                                {otherSuppliers.map(sup => {
                                  const isSelected = selectedForThis.includes(sup.id);
                                  return (
                                    <label key={sup.id} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${isSelected ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}>
                                      <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => {
                                          const updated = { ...rfqSelectedSuppliers };
                                          if (isSelected) {
                                            updated[item.ingredientId] = selectedForThis.filter(id => id !== sup.id);
                                          } else {
                                            updated[item.ingredientId] = [...selectedForThis, sup.id];
                                          }
                                          setRfqSelectedSuppliers(updated);
                                        }}
                                        className="w-4 h-4 text-green-600 border-gray-300 rounded"
                                      />
                                      <div className="flex-1">
                                        <span className="text-sm font-medium text-gray-900">{sup.name}</span>
                                        <span className="text-xs text-gray-500 ml-2">{sup.country}</span>
                                      </div>
                                    </label>
                                  );
                                })}
                              </div>
                            </details>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between mt-6">
                    <button onClick={() => setRfqStep(2)} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium flex items-center gap-2">
                      <ArrowLeft size={18} /> {t.rfqBack}
                    </button>
                    <button
                      onClick={() => {
                        const hasSuppliers = Object.values(rfqSelectedSuppliers).some(arr => arr.length > 0);
                        if (hasSuppliers) setRfqStep(4);
                      }}
                      disabled={!Object.values(rfqSelectedSuppliers).some(arr => arr.length > 0)}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {t.rfqNext} <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Send */}
              {rfqStep === 4 && (
                <div className="space-y-6 max-w-4xl">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">{t.rfqReviewTitle}</h2>
                    <p className="text-gray-500 text-sm mb-4">{t.rfqReviewDescription}</p>

                    {/* Group by Supplier */}
                    {(() => {
                      // Build supplier -> ingredients map
                      const supplierMap = {};
                      Object.entries(rfqSelectedSuppliers).forEach(([ingredientId, supplierIds]) => {
                        supplierIds.forEach(supplierId => {
                          if (!supplierMap[supplierId]) supplierMap[supplierId] = [];
                          const ing = rfqIngredients.find(i => i.ingredientId === parseInt(ingredientId));
                          if (ing) supplierMap[supplierId].push(ing);
                        });
                      });

                      return Object.entries(supplierMap).map(([supplierId, ings]) => {
                        const sup = suppliers.find(s => s.id === parseInt(supplierId));
                        const excludedForSupplier = rfqExcludedIngredients[supplierId] || [];
                        const includedIngs = ings.filter(ing => !excludedForSupplier.includes(ing.ingredientId));
                        const sentMethod = rfqSentMethods[supplierId] || null;
                        const allExcluded = includedIngs.length === 0;
                        
                        // Generate email body (only included ingredients)
                        const emailSubject = `RFQ: ${rfqProject.name}`;
                        const emailBody = `Beste ${sup?.contactPerson || sup?.name},

Graag ontvangen wij een offerte voor de volgende producten:

${includedIngs.map(ing => `- ${ing.name}${ing.volume ? ` (${ing.volume} kg)` : ''}${ing.specs ? ` - ${ing.specs}` : ''}`).join('\n')}

Graag ontvangen we informatie over:
- Prijs per kg
- MOQ
- Levertijd
- Specificaties

${rfqProject.deadline ? `Deadline project: ${new Date(rfqProject.deadline).toLocaleDateString('nl-NL')}` : ''}

Met vriendelijke groet`;

                        return (
                          <div key={supplierId} className={`border rounded-lg p-4 mb-4 ${sentMethod ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}>
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${sentMethod ? 'bg-green-100' : 'bg-gray-100'}`}>
                                  {sentMethod ? <Check size={20} className="text-green-600" /> : <Building2 size={20} className="text-gray-500" />}
                                </div>
                                <div>
                                  <h3 className="font-medium text-gray-900">{sup?.name}</h3>
                                  <span className="text-xs text-gray-500">
                                    {sup?.contact} · {includedIngs.length} {t.rfqIngredients}
                                    {excludedForSupplier.length > 0 && <span className="text-orange-600"> ({excludedForSupplier.length} {t.rfqExcludedCount})</span>}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Ingredients with exclude toggles */}
                            <div className="bg-gray-50 rounded-lg p-3 space-y-2 mb-4">
                              {ings.map(ing => {
                                const isExcluded = excludedForSupplier.includes(ing.ingredientId);
                                return (
                                  <div key={ing.ingredientId} className={`flex items-center justify-between text-sm ${isExcluded ? 'opacity-50' : ''}`}>
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => {
                                          const updated = { ...rfqExcludedIngredients };
                                          if (!updated[supplierId]) updated[supplierId] = [];
                                          if (isExcluded) {
                                            updated[supplierId] = updated[supplierId].filter(id => id !== ing.ingredientId);
                                          } else {
                                            updated[supplierId] = [...updated[supplierId], ing.ingredientId];
                                          }
                                          setRfqExcludedIngredients(updated);
                                        }}
                                        className={`w-5 h-5 rounded border flex items-center justify-center ${isExcluded ? 'bg-gray-200 border-gray-300' : 'bg-green-100 border-green-300'}`}
                                      >
                                        {!isExcluded && <Check size={12} className="text-green-600" />}
                                      </button>
                                      <span className={`text-gray-900 ${isExcluded ? 'line-through' : ''}`}>{ing.name}</span>
                                    </div>
                                    <span className="text-gray-500">{ing.volume} {t.rfqVolumeUnit} {ing.specs && `· ${ing.specs}`}</span>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Send Options */}
                            {allExcluded ? (
                              <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg text-orange-700 text-sm">
                                <AlertTriangle size={16} />
                                {t.rfqAllExcluded}
                              </div>
                            ) : (
                              <div className="flex gap-2">
                                <a
                                  href={`mailto:${sup?.contact}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`}
                                  onClick={() => setRfqSentMethods({ ...rfqSentMethods, [supplierId]: 'email' })}
                                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 ${sentMethod === 'email' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                  <Mail size={14} />
                                  {t.rfqSendViaEmail}
                                </a>
                                <button
                                  onClick={() => {
                                    if (sentMethod === 'manual') {
                                      const updated = { ...rfqSentMethods };
                                      delete updated[supplierId];
                                      setRfqSentMethods(updated);
                                    } else {
                                      setRfqSentMethods({ ...rfqSentMethods, [supplierId]: 'manual' });
                                    }
                                  }}
                                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 ${sentMethod === 'manual' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                  {sentMethod === 'manual' ? <Check size={14} /> : <CheckSquare size={14} />}
                                  {sentMethod === 'manual' ? t.rfqMarkedAsSent : t.rfqSendManually}
                                </button>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(emailBody);
                                    setRfqSentMethods({ ...rfqSentMethods, [supplierId]: 'copy' });
                                    setRfqCopiedEmail(parseInt(supplierId));
                                    setTimeout(() => setRfqCopiedEmail(null), 2000);
                                  }}
                                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 ${sentMethod === 'copy' ? 'bg-green-100 text-green-700' : rfqCopiedEmail === parseInt(supplierId) ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                  {rfqCopiedEmail === parseInt(supplierId) ? <Check size={14} /> : <Clipboard size={14} />}
                                  {rfqCopiedEmail === parseInt(supplierId) ? t.rfqEmailCopied : t.rfqCopyRequest}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()}
                  </div>

                  <div className="flex justify-between">
                    <button onClick={() => setRfqStep(3)} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium flex items-center gap-2">
                      <ArrowLeft size={18} /> {t.rfqBack}
                    </button>
                    <button
                      onClick={() => {
                        // Create project and requests, then reset
                        const newProject = {
                          id: Date.now(),
                          name: rfqProject.name,
                          startDate: new Date().toISOString().split('T')[0],
                          endDate: rfqProject.deadline || null,
                          archived: false
                        };
                        setProjects(prev => [...prev, newProject]);
                        
                        // Create requests for each ingredient/supplier combo (excluding excluded ones)
                        const newRequests = [];
                        Object.entries(rfqSelectedSuppliers).forEach(([ingredientId, supplierIds]) => {
                          const ing = rfqIngredients.find(i => i.ingredientId === parseInt(ingredientId));
                          supplierIds.forEach(supplierId => {
                            // Check if this ingredient is excluded for this supplier
                            const excludedForSupplier = rfqExcludedIngredients[supplierId] || [];
                            if (excludedForSupplier.includes(parseInt(ingredientId))) return;
                            
                            const sup = suppliers.find(s => s.id === supplierId);
                            const sentMethod = rfqSentMethods[supplierId] || null;
                            newRequests.push({
                              id: Date.now() + Math.random(),
                              project: rfqProject.name,
                              supplierId: supplierId,
                              supplier: sup?.name,
                              ingredient: ing?.name,
                              price: null,
                              moqAmount: null,
                              moqUnit: 'KG',
                              leadTimeAmount: null,
                              leadTimeUnit: 'weken',
                              responseReceived: false,
                              specReceived: false,
                              sampleReceived: false,
                              notes: ing?.specs || '',
                              status: 'pending',
                              createdAt: new Date().toISOString().split('T')[0],
                              archived: false,
                              sentMethod: sentMethod
                            });
                          });
                        });
                        setRequests(prev => [...prev, ...newRequests]);
                        
                        // Reset wizard and return to overview
                        setRfqStep(1);
                        setRfqProject({ name: '', deadline: '' });
                        setRfqIngredients([]);
                        setRfqSelectedSuppliers({});
                        setRfqExcludedIngredients({});
                        setRfqSentMethods({});
                        setRfqShowWizard(false);
                      }}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2"
                    >
                      <Check size={18} /> {t.rfqSend}
                    </button>
                  </div>
                </div>
              )}
                </>
              )}
            </div>
          )}

          {/* Requests */}

          {/* Tasks */}
          {activeTab === 'tasks' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div><h1 className="text-2xl font-semibold text-gray-900">{t.tasks}</h1><p className="text-gray-500 mt-1">{t.myTasks}</p></div>
              </div>

              {/* Add Task */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex gap-3">
                  <input type="text" value={newTaskText} onChange={(e) => setNewTaskText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddTask(newTaskProject)} placeholder={t.taskPlaceholder} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                  <select value={newTaskProject} onChange={(e) => setNewTaskProject(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm">
                    <option value="">{t.project} ({language === 'nl' ? 'optioneel' : language === 'en' ? 'optional' : 'optional'})</option>
                    {projects.filter(p => !p.archived).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                  <button onClick={() => handleAddTask(newTaskProject)} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-2"><Plus size={16} />{t.addTask}</button>
                </div>
              </div>

              {/* Open Tasks */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">{t.openTasks}</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {tasks.filter(task => !task.completed).map(task => (
                    <div key={task.id} className="px-5 py-4 flex items-center gap-4 hover:bg-gray-50">
                      <button onClick={() => handleToggleTask(task.id)} className="w-6 h-6 rounded-full border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors" title={language === 'nl' ? 'Markeer als voltooid' : language === 'en' ? 'Mark as complete' : 'Als erledigt markieren'}>
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{task.text}</p>
                        {task.project && <p className="text-xs text-gray-500 mt-0.5">{task.project}</p>}
                      </div>
                      {task.dueDate && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Calendar size={12} />
                          <span>{formatDate(task.dueDate)}</span>
                        </div>
                      )}
                      <button onClick={() => handleStartEditTask(task)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                        <Edit2 size={14} className="text-gray-400 hover:text-gray-600" />
                      </button>
                      <button onClick={() => handleDeleteTask(task.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                        <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                  ))}
                  {tasks.filter(task => !task.completed).length === 0 && (
                    <div className="px-5 py-12 text-center">
                      <CheckSquare size={24} className="text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">{language === 'nl' ? 'Geen open taken' : language === 'en' ? 'No open tasks' : 'Keine offenen Aufgaben'}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Completed Tasks */}
              {tasks.filter(task => task.completed).length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{t.completedTasks}</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {tasks.filter(task => task.completed).map(task => (
                      <div key={task.id} className="px-5 py-3 flex items-center gap-4 hover:bg-gray-50">
                        <button onClick={() => handleToggleTask(task.id)} className="w-6 h-6 rounded-full border-2 border-green-500 bg-green-500 hover:bg-green-400 hover:border-green-400 flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors" title={language === 'nl' ? 'Markeer als onvoltooid' : language === 'en' ? 'Mark as incomplete' : 'Als unvollständig markieren'}>
                          <Check size={14} className="text-white" />
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-500 line-through">{task.text}</p>
                          {task.project && <p className="text-xs text-gray-400 mt-0.5">{task.project}</p>}
                        </div>
                        <button onClick={() => handleDeleteTask(task.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                          <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* New Request */}
          {activeTab === 'new-request' && !selectedSupplier && !selectedIngredient && (
            <div className="max-w-2xl">
              <button onClick={() => setActiveTab('rfq')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"><ArrowLeft size={16} />{t.backToRequests}</button>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100"><h2 className="text-lg font-semibold text-gray-900">{t.newRequestTitle}</h2><p className="text-sm text-gray-500 mt-1">{t.sendRequestToSuppliers}</p></div>
                <div className="p-6 space-y-5">
                  <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.project}</label><input type="text" list="projects" value={newRequest.project} onChange={(e) => setNewRequest({ ...newRequest, project: e.target.value })} placeholder={t.selectOrCreateProject} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /><datalist id="projects">{existingProjects.map(p => <option key={p} value={p} />)}</datalist></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.startDate}</label><input type="date" value={newRequest.startDate} onChange={(e) => setNewRequest({ ...newRequest, startDate: e.target.value })} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.endDate} <span className="text-gray-400 font-normal">({language === 'nl' ? 'optioneel' : language === 'en' ? 'optional' : 'optional'})</span></label><input type="date" value={newRequest.endDate} onChange={(e) => setNewRequest({ ...newRequest, endDate: e.target.value })} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /></div>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.ingredient}</label>
                    <div className="relative">
                      <input type="text" value={ingredientSearchQuery || newRequest.ingredient} onChange={(e) => { setIngredientSearchQuery(e.target.value); setNewRequest({ ...newRequest, ingredient: e.target.value }); setShowIngredientDropdown(true); }} onFocus={() => setShowIngredientDropdown(true)} onBlur={() => setTimeout(() => setShowIngredientDropdown(false), 200)} placeholder={t.searchPlaceholder} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" />
                      <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                    {showIngredientDropdown && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">
                        {ingredients.filter(ing => ing.name.toLowerCase().includes((ingredientSearchQuery || '').toLowerCase())).length > 0 ? (
                          ingredients.filter(ing => ing.name.toLowerCase().includes((ingredientSearchQuery || '').toLowerCase())).map(ing => (
                            <button key={ing.id} onClick={() => { setNewRequest({ ...newRequest, ingredient: ing.name }); setIngredientSearchQuery(ing.name); setShowIngredientDropdown(false); }} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center justify-between">
                              <span className="font-medium text-gray-900">{ing.name}</span>
                              <span className="text-xs text-gray-500">{ing.category}</span>
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-sm text-gray-500">{language === 'nl' ? 'Geen ingrediënten gevonden' : language === 'en' ? 'No ingredients found' : 'Keine Zutaten gefunden'}</div>
                        )}
                      </div>
                    )}
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.suppliers}</label><MultiSelectDropdown options={suppliers} selected={newRequest.selectedSuppliers} onChange={(sel) => setNewRequest({ ...newRequest, selectedSuppliers: sel })} placeholder={t.selectSuppliers} /></div>
                  <div className="border-t border-gray-200 pt-5">
                    <p className="text-sm font-medium text-gray-700 mb-3">{t.priceInfo}</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div><label className="block text-xs text-gray-500 mb-1">{t.pricePerKg}</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">€</span><input type="number" step="0.01" value={newRequest.price} onChange={(e) => setNewRequest({ ...newRequest, price: e.target.value })} className="w-full pl-7 pr-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /></div></div>
                      <div><label className="block text-xs text-gray-500 mb-1">{t.moq}</label><div className="flex gap-2"><input type="number" value={newRequest.moqAmount} onChange={(e) => setNewRequest({ ...newRequest, moqAmount: e.target.value })} className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /><select value={newRequest.moqUnit} onChange={(e) => setNewRequest({ ...newRequest, moqUnit: e.target.value })} className="px-2 py-2 bg-white border border-gray-300 rounded-lg text-sm"><option>KG</option><option>L</option><option>LBS</option></select></div></div>
                      <div><label className="block text-xs text-gray-500 mb-1">{t.leadTime}</label><div className="flex gap-2"><input type="number" value={newRequest.leadTimeAmount} onChange={(e) => setNewRequest({ ...newRequest, leadTimeAmount: e.target.value })} className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm" /><select value={newRequest.leadTimeUnit} onChange={(e) => setNewRequest({ ...newRequest, leadTimeUnit: e.target.value })} className="px-2 py-2 bg-white border border-gray-300 rounded-lg text-sm"><option value="dagen">{t.days}</option><option value="weken">{t.weeks}</option><option value="maanden">{t.months}</option></select></div></div>
                    </div>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.notes}</label><textarea value={newRequest.notes} onChange={(e) => setNewRequest({ ...newRequest, notes: e.target.value })} placeholder={t.anyRemarks} rows={3} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm resize-none" /></div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                  <p className="text-sm text-gray-500">{newRequest.selectedSuppliers.length > 0 ? `${newRequest.selectedSuppliers.length} ${t.willBeCreated}` : t.selectAtLeastOne}</p>
                  <div className="flex gap-3"><button onClick={() => setActiveTab('rfq')} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button><button onClick={handleAddRequests} disabled={!newRequest.project || !newRequest.ingredient || newRequest.selectedSuppliers.length === 0} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed">{t.sendRequests}</button></div>
                </div>
              </div>
            </div>
          )}

          {/* Ingredients List */}
          {activeTab === 'ingredients' && !selectedIngredient && !selectedSupplier && (
            <div className="space-y-6">
              <div className="flex items-center justify-between"><div><h1 className="text-2xl font-semibold text-gray-900">{t.myIngredients}</h1><p className="text-gray-500 mt-1">{t.manageIngredients}</p></div><button onClick={() => setShowNewIngredientModal(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 shadow-sm"><Plus size={18} />{t.addIngredient}</button></div>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative flex-1 max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder={t.searchPlaceholder} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm" /></div>
                <FilterDropdown label={t.category} options={categoryOptions} selected={ingredientCategoryFilter} onChange={setIngredientCategoryFilter} />
                <FilterDropdown label={t.cultivationType} options={['biologisch', 'conventioneel']} selected={cultivationTypeFilter} onChange={setCultivationTypeFilter} />
                <FilterDropdown label={t.allergens} options={[...allergenOptions, 'Geen']} selected={ingredientAllergenFilter} onChange={setIngredientAllergenFilter} />
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.cultivationType}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.category}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.ingredient}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.internalSku}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.origin}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.numSuppliers}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.bestPrice}</th></tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredIngredients.map((ing, i) => (
                      <tr key={ing.id} onClick={() => setSelectedIngredient(ing)} className={`hover:bg-blue-50 cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="px-4 py-3"><span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${ing.cultivationType === 'biologisch' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{ing.cultivationType === 'biologisch' ? t.biological : t.conventional}</span></td>
                        <td className="px-4 py-3"><span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">{ing.category}</span></td>
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center"><Beaker size={16} className="text-purple-600" /></div><span className="text-sm font-medium text-gray-900">{ing.name}</span>{ing.allergens.length > 0 && <AlertTriangle size={14} className="text-red-500" title={ing.allergens.join(', ')} />}</div></td>
                        <td className="px-4 py-3 text-sm text-gray-600 font-mono">{ing.internalSku}</td>
                        <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-sm text-gray-600"><MapPin size={14} />{ing.origins && ing.origins.length > 0 ? ing.origins.slice(0, 2).join(', ') + (ing.origins.length > 2 ? ' +' + (ing.origins.length - 2) : '') : '-'}</div></td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded ${ing.suppliers.length > 0 ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{ing.suppliers.length}</span></td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{getBestPrice(ing) ? formatPrice(getBestPrice(ing)) : '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredIngredients.length === 0 && <div className="p-12 text-center"><Beaker size={24} className="text-gray-300 mx-auto mb-3" /><h3 className="font-medium text-gray-900 mb-1">{t.noIngredients}</h3><p className="text-sm text-gray-500">{t.addFirstIngredient}</p></div>}
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">{filteredIngredients.length} {t.ingredients.toLowerCase()}</div>
              </div>
            </div>
          )}

          {/* Ingredient Detail */}
          {selectedIngredient && !selectedSupplier && (
            <div className="space-y-6">
              <button onClick={() => { setSelectedIngredient(null); setEditingIngredientParams(false); setEditingIngredientName(false); }} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"><ArrowLeft size={16} />{t.backToIngredients}</button>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center"><Beaker size={28} className="text-purple-600" /></div>
                    <div>
                      {editingIngredientName ? (
                        <div className="flex items-center gap-2">
                          <input type="text" value={editedName} onChange={(e) => setEditedName(e.target.value)} className="text-2xl font-semibold text-gray-900 px-2 py-1 border border-gray-300 rounded-lg" autoFocus />
                          <button onClick={handleSaveName} className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700"><Check size={16} /></button>
                          <button onClick={() => setEditingIngredientName(false)} className="p-1.5 bg-gray-200 text-gray-600 rounded hover:bg-gray-300"><X size={16} /></button>
                        </div>
                      ) : (
                        <h1 className="text-2xl font-semibold text-gray-900">{selectedIngredient.name}</h1>
                      )}
                      <div className="flex items-center gap-4 mt-2">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-sm rounded">{selectedIngredient.category}</span>
                        <span className="text-sm text-gray-500">SKU: {selectedIngredient.internalSku}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleStartEditName} className="p-2 hover:bg-gray-100 rounded-lg" title={t.editName}><Edit2 size={18} className="text-gray-400" /></button>
                    <button onClick={() => handleDeleteIngredient(selectedIngredient.id)} className="p-2 hover:bg-red-50 rounded-lg"><Trash2 size={18} className="text-gray-400" /></button>
                  </div>
                </div>
              </div>

              {/* Parameters Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{t.parameters}</h3>
                  {!editingIngredientParams ? (
                    <button onClick={handleStartEditParams} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium"><Edit2 size={14} />{t.editParameters}</button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setEditingIngredientParams(false)} className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">{t.cancel}</button>
                      <button onClick={handleSaveParams} className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">{t.saveParameters}</button>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  {!editingIngredientParams ? (
                    <div className="grid grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.category}</p><p className="text-sm text-gray-900">{selectedIngredient.category || '-'}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.internalSku}</p><p className="text-sm text-gray-900 font-mono">{selectedIngredient.internalSku || '-'}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.origin}</p>{selectedIngredient.origins && selectedIngredient.origins.length > 0 ? <div className="flex flex-wrap gap-1">{selectedIngredient.origins.map((o, i) => <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded flex items-center gap-1"><MapPin size={10} />{o}</span>)}</div> : <span className="text-sm text-gray-400">-</span>}</div>
                      </div>
                      <div className="space-y-4">
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.packagingSize}</p><p className="text-sm text-gray-900">{formatPackaging(selectedIngredient.packagingAmount, selectedIngredient.packagingVolumeUnit, selectedIngredient.packagingType)}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.shelfLife}</p><p className="text-sm text-gray-900">{formatShelfLife(selectedIngredient.shelfLifeAmount, selectedIngredient.shelfLifeUnit)}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.storageConditions}</p>{selectedIngredient.storageConditions && selectedIngredient.storageConditions.length > 0 ? <div className="flex flex-wrap gap-1">{selectedIngredient.storageConditions.map((c, i) => <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">{getStorageConditionLabel(c)}</span>)}</div> : <span className="text-sm text-gray-400">-</span>}</div>
                      </div>
                      <div className="space-y-4">
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.allergens}</p>{selectedIngredient.allergens.length > 0 ? <div className="flex flex-wrap gap-1">{selectedIngredient.allergens.map((a, i) => <span key={i} className="px-2 py-0.5 bg-red-50 text-red-700 text-xs rounded flex items-center gap-1"><AlertTriangle size={10} />{a}</span>)}</div> : <span className="text-sm text-gray-400">{t.allergenFree}</span>}</div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.cultivationType}</p><span className={`px-3 py-1 text-sm font-semibold rounded-full ${selectedIngredient.cultivationType === 'biologisch' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{selectedIngredient.cultivationType === 'biologisch' ? t.biological : t.conventional}</span></div>
                        <div><p className="text-xs text-gray-500 uppercase font-medium mb-1">{t.certifications}</p><div className="flex flex-wrap gap-2">{selectedIngredient.kosher && <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">{t.kosher}</span>}{selectedIngredient.halal && <span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-xs rounded">{t.halal}</span>}{!selectedIngredient.kosher && !selectedIngredient.halal && <span className="text-sm text-gray-400">-</span>}</div></div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.category}</label><select value={editedParams.category || ''} onChange={(e) => setEditedParams({ ...editedParams, category: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                      <div><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.internalSku}</label><input type="text" value={editedParams.internalSku || ''} onChange={(e) => setEditedParams({ ...editedParams, internalSku: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono" /></div>
                      <div className="relative"><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.origin}</label>
                        <div className="flex flex-wrap gap-1 p-2 border border-gray-300 rounded-lg min-h-[42px]">
                          {(editedParams.origins || []).map((o, i) => <span key={i} className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded flex items-center gap-1">{o}<button type="button" onClick={() => setEditedParams({ ...editedParams, origins: editedParams.origins.filter((_, idx) => idx !== i) })} className="hover:text-green-600">×</button></span>)}
                          <input type="text" value={originSearchQuery} onChange={(e) => { setOriginSearchQuery(e.target.value); setShowOriginDropdown(true); }} onFocus={() => setShowOriginDropdown(true)} onBlur={() => setTimeout(() => setShowOriginDropdown(false), 200)} placeholder={editedParams.origins?.length ? '' : t.origin} className="flex-1 min-w-[100px] text-sm outline-none" />
                        </div>
                        {showOriginDropdown && (
                          <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">
                            <div className="px-3 py-1.5 text-xs font-medium text-gray-500 bg-gray-50">{language === 'nl' ? 'Continenten' : language === 'en' ? 'Continents' : 'Kontinente'}</div>
                            {continents.filter(c => c.toLowerCase().includes(originSearchQuery.toLowerCase()) && !(editedParams.origins || []).includes(c)).map(c => <button key={c} onClick={() => { setEditedParams({ ...editedParams, origins: [...(editedParams.origins || []), c] }); setOriginSearchQuery(''); }} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{c}</button>)}
                            <div className="px-3 py-1.5 text-xs font-medium text-gray-500 bg-gray-50">{language === 'nl' ? 'Landen' : language === 'en' ? 'Countries' : 'Länder'}</div>
                            {countries.filter(c => c.toLowerCase().includes(originSearchQuery.toLowerCase()) && !(editedParams.origins || []).includes(c)).slice(0, 15).map(c => <button key={c} onClick={() => { setEditedParams({ ...editedParams, origins: [...(editedParams.origins || []), c] }); setOriginSearchQuery(''); }} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{c}</button>)}
                          </div>
                        )}
                      </div>
                      <div><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.packagingSize}</label><div className="flex gap-2"><input type="number" value={editedParams.packagingAmount || ''} onChange={(e) => setEditedParams({ ...editedParams, packagingAmount: e.target.value })} className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="25" /><select value={editedParams.packagingVolumeUnit || 'KG'} onChange={(e) => setEditedParams({ ...editedParams, packagingVolumeUnit: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">{volumeUnits.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}</select><select value={editedParams.packagingType || 'Zakken'} onChange={(e) => setEditedParams({ ...editedParams, packagingType: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">{packagingTypes.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}</select></div></div>
                      <div><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.shelfLife}</label><div className="flex gap-2"><input type="number" value={editedParams.shelfLifeAmount || ''} onChange={(e) => setEditedParams({ ...editedParams, shelfLifeAmount: e.target.value })} className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="24" /><select value={editedParams.shelfLifeUnit || 'maanden'} onChange={(e) => setEditedParams({ ...editedParams, shelfLifeUnit: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">{shelfLifeUnits.map(u => <option key={u.id} value={u.name}>{u[language] || u.en}</option>)}</select></div></div>
                      <div><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.storageConditions}</label><div className="relative"><div className="flex flex-wrap gap-1 p-2 border border-gray-300 rounded-lg min-h-[42px] cursor-pointer" onClick={() => setShowStorageDropdown(!showStorageDropdown)}>{(editedParams.storageConditions || []).map(id => { const opt = storageConditionOptions.find(o => o.id === id); return opt ? <span key={id} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded flex items-center gap-1">{opt[language] || opt.en}<button type="button" onClick={(e) => { e.stopPropagation(); setEditedParams({ ...editedParams, storageConditions: editedParams.storageConditions.filter(x => x !== id) }); }} className="hover:text-blue-600">×</button></span> : null; })}{(editedParams.storageConditions || []).length === 0 && <span className="text-sm text-gray-400">{t.storageConditions}...</span>}</div>{showStorageDropdown && <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">{storageConditionOptions.filter(opt => !(editedParams.storageConditions || []).includes(opt.id)).map(opt => <button key={opt.id} onClick={() => setEditedParams({ ...editedParams, storageConditions: [...(editedParams.storageConditions || []), opt.id] })} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{opt[language] || opt.en}</button>)}</div>}</div></div>
                      <div className="col-span-2"><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.allergens}</label><div className="flex flex-wrap gap-3">{allergenOptions.map(a => <label key={a} className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={(editedParams.allergens || []).includes(a)} onChange={() => setEditedParams({ ...editedParams, allergens: (editedParams.allergens || []).includes(a) ? editedParams.allergens.filter(x => x !== a) : [...(editedParams.allergens || []), a] })} className="w-4 h-4 text-red-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{a}</span></label>)}</div></div>
                      <div className="col-span-2"><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.cultivationType}</label><div className="flex gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="cultivationType" checked={editedParams.cultivationType === 'biologisch'} onChange={() => setEditedParams({ ...editedParams, cultivationType: 'biologisch' })} className="w-4 h-4 text-green-600 border-gray-300" /><span className="text-sm text-gray-700">{t.biological}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="cultivationType" checked={editedParams.cultivationType === 'conventioneel'} onChange={() => setEditedParams({ ...editedParams, cultivationType: 'conventioneel' })} className="w-4 h-4 text-green-600 border-gray-300" /><span className="text-sm text-gray-700">{t.conventional}</span></label></div></div>
                      <div className="col-span-2"><label className="block text-xs text-gray-500 uppercase font-medium mb-1.5">{t.certifications}</label><div className="flex flex-wrap gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editedParams.kosher || false} onChange={(e) => setEditedParams({ ...editedParams, kosher: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.kosher}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editedParams.halal || false} onChange={(e) => setEditedParams({ ...editedParams, halal: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.halal}</span></label></div></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Linked Suppliers */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between"><h3 className="font-semibold text-gray-900">{t.linkedSuppliers}</h3><button onClick={() => setShowAddSupplierToIngredient(true)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium"><Plus size={16} />{t.addSupplierLink}</button></div>
                {selectedIngredient.suppliers.length > 0 ? (
                  <table className="w-full">
                    <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.supplier}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.supplierSku}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.price}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.moq}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.leadTime}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.origin}</th><th className="px-4 py-3"></th></tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedIngredient.suppliers.map((sup, i) => (
                        <tr key={sup.supplierId} className={`hover:bg-blue-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                          <td className="px-4 py-3"><button onClick={() => { setSelectedSupplier(suppliers.find(s => s.id === sup.supplierId)); setSupplierTab('description'); }} className="text-sm font-medium text-gray-900 hover:text-green-600">{sup.supplierName}</button></td>
                          <td className="px-4 py-3 text-sm text-gray-600 font-mono">{sup.supplierSku || '-'}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{formatPrice(sup.price)}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{sup.moq || '-'}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{sup.leadTime || '-'}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{sup.origin || '-'}</td>
                          <td className="px-4 py-3"><button onClick={() => handleRemoveSupplierFromIngredient(sup.supplierId)} className="p-1 hover:bg-red-50 rounded"><Trash2 size={14} className="text-gray-400 hover:text-red-500" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-12 text-center"><Building2 size={24} className="text-gray-300 mx-auto mb-3" /><p className="text-sm text-gray-500">{t.noLinkedSuppliers}</p></div>
                )}
              </div>

              {/* Other Suppliers in Network */}
              {getOtherSuppliersForIngredient(selectedIngredient).length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{t.otherSuppliers}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{t.otherSuppliersDesc}</p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {getOtherSuppliersForIngredient(selectedIngredient).map((sup) => (
                      <div key={sup.id} className="px-5 py-3 flex items-center justify-between hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center"><Building2 size={16} className="text-gray-500" /></div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{sup.name}</p>
                            <p className="text-xs text-gray-500">{sup.city}, {sup.country}</p>
                          </div>
                          <div className="flex gap-1 ml-2">
                            {sup.specialties.slice(0, 2).map((s, i) => <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">{s}</span>)}
                          </div>
                        </div>
                        <button onClick={() => { setNewSupplierLink({ supplierId: sup.id, supplierSku: '', price: '', moq: '', leadTime: '', origin: '' }); setShowAddSupplierToIngredient(true); }} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-lg font-medium">
                          <Plus size={14} />{t.addToIngredient}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Suppliers List */}
          {activeTab === 'suppliers' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              <div className="flex items-center justify-between"><div><h1 className="text-2xl font-semibold text-gray-900">{t.suppliers}</h1><p className="text-gray-500 mt-1">{t.manageSupplierNetwork}</p></div><button onClick={() => setShowNewSupplierModal(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 shadow-sm"><Plus size={18} />{t.addSupplierBtn}</button></div>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative flex-1 max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder={t.searchPlaceholder} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm" /></div>
                <FilterDropdown label={t.country} options={allCountries} selected={countryFilter} onChange={setCountryFilter} />
                <FilterDropdown label={t.certifications} options={allCertifications} selected={certFilter} onChange={setCertFilter} />
                <FilterDropdown label={t.services} options={['Bulk', 'Private Label']} selected={serviceFilter} onChange={setServiceFilter} />
                {(countryFilter.length > 0 || certFilter.length > 0 || serviceFilter.length > 0) && <button onClick={() => { setCountryFilter([]); setCertFilter([]); setServiceFilter([]); }} className="text-sm text-gray-500 hover:text-gray-700">Clear all</button>}
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase w-64">{t.supplier}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.country}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.city}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.specialties}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.certifications}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.services}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.rating}</th><th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{t.contact}</th></tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredSuppliers.map((sup, i) => (
                      <tr key={sup.id} onClick={() => { setSelectedSupplier(sup); setSupplierTab('description'); }} className={`hover:bg-blue-50 cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center"><Building2 size={16} className="text-gray-500" /></div><span className="text-sm font-medium text-gray-900">{sup.name}</span></div></td>
                        <td className="px-4 py-3 text-sm text-gray-600">{sup.country}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{sup.city}</td>
                        <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{sup.specialties.slice(0, 2).map((s, j) => <span key={j} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">{s}</span>)}{sup.specialties.length > 2 && <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">+{sup.specialties.length - 2}</span>}</div></td>
                        <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{sup.certifications.slice(0, 2).map((c, j) => <span key={j} className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded">{c.name}</span>)}{sup.certifications.length > 2 && <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">+{sup.certifications.length - 2}</span>}</div></td>
                        <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{(sup.services || []).map((s, j) => <span key={j} className="px-2 py-0.5 bg-purple-50 text-purple-700 text-xs rounded">{s}</span>)}</div></td>
                        <td className="px-4 py-3"><RatingStars rating={sup.rating} /></td>
                        <td className="px-4 py-3 text-sm text-gray-600">{sup.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredSuppliers.length === 0 && <div className="p-12 text-center"><Building2 size={24} className="text-gray-300 mx-auto mb-3" /><h3 className="font-medium text-gray-900 mb-1">{t.noSuppliersFound}</h3><p className="text-sm text-gray-500">{t.adjustSearch}</p></div>}
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">{filteredSuppliers.length} {t.suppliers.toLowerCase()}</div>
              </div>
            </div>
          )}

          {/* Supplier Detail */}
          {selectedSupplier && (
            <div className="space-y-6">
              <button onClick={() => { setSelectedSupplier(null); if (selectedIngredient) setActiveTab('ingredients'); }} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"><ArrowLeft size={16} />{t.backToSuppliers}</button>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center"><Building2 size={28} className="text-gray-500" /></div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between"><div><h1 className="text-2xl font-semibold text-gray-900">{selectedSupplier.name}</h1><p className="text-gray-500 mt-0.5">{selectedSupplier.city}, {selectedSupplier.country}</p></div><button className="p-2 hover:bg-gray-100 rounded-lg"><Edit2 size={18} className="text-gray-400" /></button></div>
                    <div className="flex items-center gap-4 mt-3"><RatingStars rating={selectedSupplier.rating} /><span className="text-gray-300">|</span><span className="text-sm text-gray-600">{selectedSupplier.contact}</span>{selectedSupplier.website && <><span className="text-gray-300">|</span><a href={`https://${selectedSupplier.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1">{selectedSupplier.website}<ExternalLink size={12} /></a></>}</div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="border-b border-gray-100"><nav className="flex gap-1 px-4">{[{ id: 'description', label: t.description }, { id: 'products', label: t.products }, { id: 'certificates', label: t.certificates }, { id: 'documents', label: t.documents }, { id: 'requests', label: t.requests }, { id: 'notes', label: t.notes }].map(tab => <button key={tab.id} onClick={() => setSupplierTab(tab.id)} className={`px-4 py-3 text-sm font-medium border-b-2 ${supplierTab === tab.id ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>{tab.label}</button>)}</nav></div>
                <div className="p-6">
                  {supplierTab === 'description' && (
                    <div className="space-y-6">
                      <div><h3 className="text-sm font-medium text-gray-500 mb-2">{t.aboutCompany}</h3><p className="text-gray-700 leading-relaxed">{selectedSupplier.description || t.noDescription}</p></div>
                      <div><h3 className="text-sm font-medium text-gray-500 mb-2">{t.specialties}</h3><div className="flex flex-wrap gap-2">{selectedSupplier.specialties.map((spec, i) => <span key={i} className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full font-medium">{spec}</span>)}</div></div>
                      <div className="grid grid-cols-2 gap-6"><div><h3 className="text-sm font-medium text-gray-500 mb-3">{t.contactDetails}</h3><div className="space-y-2 text-sm"><div><span className="text-gray-500">{t.contactPerson}:</span> <span className="text-gray-900">{selectedSupplier.contactPerson || '-'}</span></div><div><span className="text-gray-500">{t.email}:</span> <span className="text-gray-900">{selectedSupplier.contact}</span></div><div><span className="text-gray-500">{t.phone}:</span> <span className="text-gray-900">{selectedSupplier.phone || '-'}</span></div></div></div></div>
                    </div>
                  )}
                  {supplierTab === 'certificates' && (
                    <div>{selectedSupplier.certifications.length > 0 ? <div className="space-y-3">{selectedSupplier.certifications.map((cert, i) => <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle2 size={20} className="text-green-600" /></div><div><p className="font-medium text-gray-900">{cert.name}</p><p className="text-xs text-gray-500">{t.validUntil}: {cert.validUntil || '-'}</p></div></div>{cert.document && <button className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-medium"><Download size={16} />Download</button>}</div>)}</div> : <p className="text-gray-500 text-center py-8">{t.noCertificates}</p>}</div>
                  )}
                  {supplierTab === 'products' && (
                    <div className="-m-6">
                      {selectedSupplier.products && selectedSupplier.products.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.linkStatus}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.category}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.productName}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.supplierSku}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.pricePerKg}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t.moq}</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"></th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {selectedSupplier.products.map((prod, i) => {
                                const linked = isProductLinked(selectedSupplier.id, prod.name);
                                const matchingIng = getMatchingIngredient(prod.name);
                                const isEditing = editingProduct?.supplierId === selectedSupplier.id && editingProduct?.productId === prod.id;
                                
                                if (isEditing) {
                                  return (
                                    <tr key={prod.id} className="bg-yellow-50">
                                      <td className="px-4 py-3">
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">
                                          <Edit2 size={12} />
                                          {t.editProduct}
                                        </span>
                                      </td>
                                      <td className="px-4 py-2">
                                        <input 
                                          type="text" 
                                          value={editingProductData?.category || ''} 
                                          onChange={(e) => setEditingProductData({ ...editingProductData, category: e.target.value })}
                                          className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                                          placeholder={t.category}
                                        />
                                      </td>
                                      <td className="px-4 py-2">
                                        <input 
                                          type="text" 
                                          value={editingProductData?.name || ''} 
                                          onChange={(e) => setEditingProductData({ ...editingProductData, name: e.target.value })}
                                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                                          placeholder={t.productName}
                                        />
                                      </td>
                                      <td className="px-4 py-2">
                                        <input 
                                          type="text" 
                                          value={editingProductData?.sku || ''} 
                                          onChange={(e) => setEditingProductData({ ...editingProductData, sku: e.target.value })}
                                          className="w-24 px-2 py-1 border border-gray-300 rounded text-sm font-mono"
                                          placeholder="SKU"
                                        />
                                      </td>
                                      <td className="px-4 py-2">
                                        <div className="flex items-center gap-1">
                                          <span className="text-gray-400 text-sm">€</span>
                                          <input 
                                            type="number" 
                                            step="0.01"
                                            value={editingProductData?.price || ''} 
                                            onChange={(e) => setEditingProductData({ ...editingProductData, price: e.target.value })}
                                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                                            placeholder="0.00"
                                          />
                                        </div>
                                      </td>
                                      <td className="px-4 py-2">
                                        <input 
                                          type="text" 
                                          value={editingProductData?.moq || ''} 
                                          onChange={(e) => setEditingProductData({ ...editingProductData, moq: e.target.value })}
                                          className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                                          placeholder="100 KG"
                                        />
                                      </td>
                                      <td className="px-4 py-2">
                                        <div className="flex gap-1">
                                          <button 
                                            onClick={handleSaveEditProduct}
                                            className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700"
                                          >
                                            <Check size={14} />
                                          </button>
                                          <button 
                                            onClick={() => { setEditingProduct(null); setEditingProductData(null); }}
                                            className="p-1.5 bg-gray-200 text-gray-600 rounded hover:bg-gray-300"
                                          >
                                            <X size={14} />
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                }
                                
                                return (
                                  <tr key={prod.id} className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'} ${linked ? 'bg-green-50/50' : ''}`}>
                                    <td className="px-4 py-3">
                                      {linked ? (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                                          <CheckCircle2 size={12} />
                                          {t.linked}
                                        </span>
                                      ) : matchingIng ? (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                                          {t.inYourInventory}
                                        </span>
                                      ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                                          {t.notInInventory}
                                        </span>
                                      )}
                                    </td>
                                    <td className="px-4 py-3"><span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">{prod.category}</span></td>
                                    <td className="px-4 py-3">
                                      <span className={`text-sm font-medium ${linked ? 'text-green-700' : 'text-gray-900'}`}>{prod.name}</span>
                                    </td>
                                    <td className="px-4 py-3"><span className="text-sm text-gray-600 font-mono">{prod.sku || '-'}</span></td>
                                    <td className="px-4 py-3"><span className="text-sm font-medium text-gray-900">{formatPrice(prod.price)}</span></td>
                                    <td className="px-4 py-3"><span className="text-sm text-gray-600">{prod.moq || '-'}</span></td>
                                    <td className="px-4 py-3 text-right">
                                      <div className="flex items-center justify-end gap-1">
                                        <button 
                                          onClick={() => {
                                            setEditingProduct({ supplierId: selectedSupplier.id, productId: prod.id });
                                            setEditingProductData({ 
                                              name: prod.name, 
                                              sku: prod.sku || '', 
                                              price: prod.price || '', 
                                              moq: prod.moq || '',
                                              category: prod.category || ''
                                            });
                                          }}
                                          className="p-1.5 hover:bg-gray-100 rounded-lg"
                                          title={t.editProduct}
                                        >
                                          <Edit2 size={14} className="text-gray-400 hover:text-gray-600" />
                                        </button>
                                        {linked ? (
                                          <button 
                                            onClick={() => handleUnlinkProduct(selectedSupplier.id, prod.name)}
                                            className="text-xs text-red-600 hover:text-red-700 font-medium hover:bg-red-50 px-2 py-1 rounded"
                                          >
                                            {t.unlinkFromInventory}
                                          </button>
                                        ) : (
                                          <button 
                                            onClick={() => handleLinkProduct(selectedSupplier, prod)}
                                            className="text-xs text-green-600 hover:text-green-700 font-medium hover:bg-green-50 px-2 py-1 rounded"
                                          >
                                            {t.linkToInventory}
                                          </button>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="p-6"><p className="text-gray-500 text-center py-8">{t.noProducts}</p></div>
                      )}
                    </div>
                  )}
                  {supplierTab === 'documents' && (
                    <div>{selectedSupplier.documents.length > 0 ? <div className="space-y-2">{selectedSupplier.documents.map((doc, i) => <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"><div className="flex items-center gap-3"><div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center"><FileText size={18} className="text-gray-500" /></div><div><p className="text-sm font-medium text-gray-900">{doc.name}</p><p className="text-xs text-gray-500">{doc.type} · {doc.date}</p></div></div><button className="text-sm text-green-600 hover:text-green-700"><Download size={16} /></button></div>)}</div> : <p className="text-gray-500 text-center py-8">{t.noDocuments}</p>}<button className="flex items-center gap-2 mt-4 text-sm text-green-600 hover:text-green-700 font-medium"><Upload size={16} />{t.uploadDocument}</button></div>
                  )}
                  {supplierTab === 'requests' && (
                    <div>{getSupplierRequests(selectedSupplier.id).length > 0 ? <div className="space-y-2">{getSupplierRequests(selectedSupplier.id).map(req => <div key={req.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"><div><p className="text-sm font-medium text-gray-900">{req.project}</p><p className="text-xs text-gray-500">{req.ingredient} · {req.createdAt}</p></div><div className="flex items-center gap-3"><span className="text-sm text-gray-600 font-mono">{formatPrice(req.price)}</span><StatusBadge status={req.status} t={t} /></div></div>)}</div> : <p className="text-gray-500 text-center py-8">{t.noRequestsForSupplier}</p>}</div>
                  )}
                  {supplierTab === 'notes' && (
                    <div className="space-y-4">
                      <div className="border border-gray-200 rounded-lg p-4"><textarea value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder={t.addNote} rows={3} className="w-full px-0 py-0 border-0 text-sm focus:outline-none resize-none" /><div className="flex justify-end mt-2"><button onClick={() => handleAddNote(selectedSupplier.id)} disabled={!newNote.trim()} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed">{t.save}</button></div></div>
                      <div className="space-y-3">
                        {selectedSupplier.notes && selectedSupplier.notes.length > 0 ? selectedSupplier.notes.map(note => (
                          <div key={note.id} className="bg-gray-50 rounded-lg p-4">
                            {editingNote === note.id ? <div><textarea value={editingNoteText} onChange={(e) => setEditingNoteText(e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none" /><div className="flex justify-end gap-2 mt-2"><button onClick={() => { setEditingNote(null); setEditingNoteText(''); }} className="px-3 py-1.5 text-sm text-gray-600">{t.cancelEdit}</button><button onClick={() => handleSaveEditNote(selectedSupplier.id, note.id)} className="px-3 py-1.5 bg-green-600 text-white rounded text-sm font-medium hover:bg-green-700">{t.updateNote}</button></div></div> : <><p className="text-gray-700 whitespace-pre-wrap mb-3">{note.text}</p><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs text-gray-500"><span className="font-medium text-gray-700">{note.author}</span><span>·</span><span>{note.timestamp}</span></div><div className="flex items-center gap-1"><button onClick={() => { setEditingNote(note.id); setEditingNoteText(note.text); }} className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded">{t.editNote}</button><button onClick={() => handleDeleteNote(selectedSupplier.id, note.id)} className="px-2 py-1 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 rounded">{t.deleteNote}</button></div></div></>}
                          </div>
                        )) : <p className="text-gray-500 text-center py-4">{t.noNotes}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Discovery */}
          {activeTab === 'discovery' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              <div><h1 className="text-2xl font-semibold text-gray-900">{t.discovery}</h1><p className="text-gray-500 mt-1">{t.discoveryDesc}</p></div>
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-10 text-center">
                <h2 className="text-2xl font-semibold text-white mb-2">{t.searchIngredients}</h2>
                <p className="text-green-100 mb-6">{t.searchThousands}</p>
                <div className="max-w-xl mx-auto relative"><Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder={t.searchExample} value={discoverySearch} onChange={(e) => setDiscoverySearch(e.target.value)} className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-white/30" /></div>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-4">{t.popularCategories}</h3>
                <div className="grid grid-cols-4 gap-3">{[{ name: 'Proteïnen', count: 342, icon: '💪' }, { name: 'Vezels', count: 156, icon: '🌾' }, { name: 'Vitamines', count: 289, icon: '💊' }, { name: 'Mineralen', count: 198, icon: '⚡' }, { name: 'Zoetstoffen', count: 87, icon: '🍯' }, { name: 'Vetten & Oliën', count: 134, icon: '🫒' }, { name: 'Granen', count: 256, icon: '🌿' }, { name: 'Omega\'s', count: 78, icon: '🐟' }].map((cat, i) => <button key={i} className="bg-white rounded-xl p-4 text-left hover:shadow-md border border-gray-100 transition-all group"><span className="text-2xl mb-2 block">{cat.icon}</span><p className="font-medium text-gray-900 group-hover:text-green-600">{cat.name}</p><p className="text-xs text-gray-500">{cat.count} ingredients</p></button>)}</div>
              </div>
              <div className="bg-gray-900 rounded-xl p-6 flex items-center justify-between"><div><h3 className="font-semibold text-white mb-1">{t.needFullAccess}</h3><p className="text-sm text-gray-400">{t.upgradeToPro}</p></div><button className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-500">{t.viewPro}<ExternalLink size={16} /></button></div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && !selectedSupplier && !selectedIngredient && (
            <div className="space-y-6">
              <div><h1 className="text-2xl font-semibold text-gray-900">{t.settings}</h1></div>
              
              {/* Settings Tabs */}
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
                {[
                  { id: 'account', icon: Users, label: t.account },
                  { id: 'company', icon: Briefcase, label: t.companyInfo },
                  { id: 'team', icon: Users, label: t.teamMembers },
                  { id: 'products', icon: Package, label: t.productSettings },
                  { id: 'requests', icon: FileText, label: t.requestSettings },
                  { id: 'email', icon: Mail, label: t.emailTemplate },
                ].map(tab => (
                  <button key={tab.id} onClick={() => setSettingsTab(tab.id)} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${settingsTab === tab.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Account Settings */}
              {settingsTab === 'account' && (
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">{t.account}</h3>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.fullName}</label>
                        <input type="text" value={userProfile.name} onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.email}</label>
                        <input type="email" value={userProfile.email} onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.save}</button>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">{t.changePassword}</h3>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.currentPassword}</label>
                        <input type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.newPassword}</label>
                        <input type="password" value={passwordForm.new} onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.confirmPassword}</label>
                        <input type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.changePassword}</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Company Settings */}
              {settingsTab === 'company' && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{t.companyInfo}</h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyName}</label>
                      <input type="text" value={companyData.name} onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyAddress}</label>
                      <input type="text" value={companyData.address} onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyCity}</label>
                        <input type="text" value={companyData.city} onChange={(e) => setCompanyData({ ...companyData, city: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyCountry}</label>
                        <input type="text" value={companyData.country} onChange={(e) => setCompanyData({ ...companyData, country: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyVat}</label>
                        <input type="text" value={companyData.vat} onChange={(e) => setCompanyData({ ...companyData, vat: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyPhone}</label>
                        <input type="text" value={companyData.phone} onChange={(e) => setCompanyData({ ...companyData, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.save}</button>
                  </div>
                </div>
              )}

              {/* Team Members */}
              {settingsTab === 'team' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{t.teamMembers}</h3>
                    </div>
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-100">
                        <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                          <th className="px-6 py-3">{t.fullName}</th>
                          <th className="px-6 py-3">{t.email}</th>
                          <th className="px-6 py-3">{t.role}</th>
                          <th className="px-6 py-3">{t.lastActive}</th>
                          <th className="px-6 py-3"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {teamMembers.map(member => (
                          <tr key={member.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-medium">{member.avatar}</div>
                                <span className="text-sm font-medium text-gray-900">{member.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">{member.email}</td>
                            <td className="px-6 py-4">
                              <select value={member.role} onChange={(e) => handleUpdateMemberRole(member.id, e.target.value)} className="px-2 py-1 border border-gray-200 rounded text-sm">
                                <option value="admin">{t.admin}</option>
                                <option value="member">{t.member}</option>
                                <option value="viewer">{t.viewer}</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{member.lastActive}</td>
                            <td className="px-6 py-4">
                              {member.id !== 1 && (
                                <button onClick={() => handleRemoveTeamMember(member.id)} className="text-sm text-red-600 hover:text-red-700">{t.removeUser}</button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                      <div className="flex gap-3">
                        <input type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder={t.email} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                          <option value="admin">{t.admin}</option>
                          <option value="member">{t.member}</option>
                          <option value="viewer">{t.viewer}</option>
                        </select>
                        <button onClick={handleInviteUser} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.inviteUser}</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Product Settings */}
              {settingsTab === 'products' && (
                <div className="grid grid-cols-3 gap-6">
                  {/* Volume Units */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">{t.volumeUnits}</h3>
                      <p className="text-sm text-gray-500 mt-1">{t.volumeUnitsDesc}</p>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-64 overflow-auto">
                      {volumeUnits.map(unit => (
                        <div key={unit.id} className="px-6 py-2.5 flex items-center justify-between hover:bg-gray-50">
                          <span className="text-sm text-gray-900">{unit.name}</span>
                          <button onClick={() => handleDeleteVolumeUnit(unit.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                            <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                      <div className="flex gap-2">
                        <input type="text" value={newVolumeUnit} onChange={(e) => setNewVolumeUnit(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddVolumeUnit()} placeholder="KG, Liter..." className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        <button onClick={handleAddVolumeUnit} className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"><Plus size={16} /></button>
                      </div>
                    </div>
                  </div>

                  {/* Packaging Types */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">{t.packagingTypes}</h3>
                      <p className="text-sm text-gray-500 mt-1">{t.packagingTypesDesc}</p>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-64 overflow-auto">
                      {packagingTypes.map(type => (
                        <div key={type.id} className="px-6 py-2.5 flex items-center justify-between hover:bg-gray-50">
                          <span className="text-sm text-gray-900">{type.name}</span>
                          <button onClick={() => handleDeletePackagingType(type.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                            <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                      <div className="flex gap-2">
                        <input type="text" value={newPackagingType} onChange={(e) => setNewPackagingType(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddPackagingType()} placeholder="Zakken, Drums..." className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        <button onClick={handleAddPackagingType} className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"><Plus size={16} /></button>
                      </div>
                    </div>
                  </div>

                  {/* Shelf Life Units */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">{t.shelfLifeUnits}</h3>
                      <p className="text-sm text-gray-500 mt-1">{t.shelfLifeUnitsDesc}</p>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-64 overflow-auto">
                      {shelfLifeUnits.map(unit => (
                        <div key={unit.id} className="px-6 py-2.5 flex items-center justify-between hover:bg-gray-50">
                          <span className="text-sm text-gray-900">{unit[language] || unit.en}</span>
                          <button onClick={() => handleDeleteShelfLifeUnit(unit.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                            <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                      <div className="flex gap-2">
                        <input type="text" value={newShelfLifeUnit} onChange={(e) => setNewShelfLifeUnit(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddShelfLifeUnit()} placeholder="Jaren, Kwartalen..." className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        <button onClick={handleAddShelfLifeUnit} className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"><Plus size={16} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Request Settings */}
              {settingsTab === 'requests' && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{t.rejectionReasons}</h3>
                    <p className="text-sm text-gray-500 mt-1">{t.rejectionReasonsDesc}</p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {rejectionReasons.map(reason => (
                      <div key={reason.id} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50">
                        <span className="text-sm text-gray-900">{reason.text}</span>
                        <button onClick={() => handleDeleteRejectionReason(reason.id)} className="p-1.5 hover:bg-red-50 rounded-lg">
                          <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                    <div className="flex gap-3">
                      <input type="text" value={newReasonText} onChange={(e) => setNewReasonText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddRejectionReason()} placeholder={t.reasonPlaceholder} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                      <button onClick={handleAddRejectionReason} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-2"><Plus size={16} />{t.addReason}</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Email Template Settings */}
              {settingsTab === 'email' && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{t.emailTemplate}</h3>
                    <p className="text-sm text-gray-500 mt-1">{t.emailTemplateDesc}</p>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.emailSubjectTemplate}</label>
                      <input 
                        type="text" 
                        value={emailTemplate.subject} 
                        onChange={(e) => setEmailTemplate({ ...emailTemplate, subject: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.emailBodyTemplate}</label>
                      <textarea 
                        value={emailTemplate.body} 
                        onChange={(e) => setEmailTemplate({ ...emailTemplate, body: e.target.value })}
                        rows={12}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono resize-none"
                      />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">{t.templateVariables}</p>
                      <div className="flex flex-wrap gap-2">
                        {['{projectName}', '{contactPerson}', '{supplierName}', '{ingredientList}', '{deadline}'].map(variable => (
                          <code key={variable} className="px-2 py-1 bg-white border border-gray-200 rounded text-xs text-gray-600">{variable}</code>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-2">
                      <Check size={16} />{t.saveTemplate}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {selectedRequest && editingRequestData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => { setSelectedRequest(null); setEditingRequestData(null); }} />
          <div className="relative bg-white rounded-xl w-full max-w-lg mx-4 shadow-xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100"><div><h2 className="text-lg font-semibold text-gray-900">{t.requestDetails}</h2><p className="text-sm text-gray-500">{t.editRequest}</p></div><button onClick={() => { setSelectedRequest(null); setEditingRequestData(null); }} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.supplier}</label><input type="text" value={editingRequestData.supplier} disabled className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm text-gray-500" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.ingredient}</label><input type="text" value={editingRequestData.ingredient} onChange={(e) => setEditingRequestData({ ...editingRequestData, ingredient: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs text-gray-500 mb-1">{t.pricePerKg}</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">€</span><input type="number" step="0.01" value={editingRequestData.price || ''} onChange={(e) => setEditingRequestData({ ...editingRequestData, price: e.target.value })} className="w-full pl-7 pr-2 py-2 border border-gray-300 rounded-lg text-sm" /></div></div>
                <div><label className="block text-xs text-gray-500 mb-1">{t.moq}</label><div className="flex gap-1"><input type="number" value={editingRequestData.moqAmount || ''} onChange={(e) => setEditingRequestData({ ...editingRequestData, moqAmount: e.target.value })} className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-sm" /><select value={editingRequestData.moqUnit} onChange={(e) => setEditingRequestData({ ...editingRequestData, moqUnit: e.target.value })} className="px-2 py-2 border border-gray-300 rounded-lg text-sm"><option>KG</option><option>L</option><option>LBS</option></select></div></div>
                <div><label className="block text-xs text-gray-500 mb-1">{t.leadTime}</label><div className="flex gap-1"><input type="number" value={editingRequestData.leadTimeAmount || ''} onChange={(e) => setEditingRequestData({ ...editingRequestData, leadTimeAmount: e.target.value })} className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-sm" /><select value={editingRequestData.leadTimeUnit} onChange={(e) => setEditingRequestData({ ...editingRequestData, leadTimeUnit: e.target.value })} className="px-2 py-2 border border-gray-300 rounded-lg text-sm"><option value="dagen">{t.days}</option><option value="weken">{t.weeks}</option><option value="maanden">{t.months}</option></select></div></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.status}</label><select value={editingRequestData.status} onChange={(e) => setEditingRequestData({ ...editingRequestData, status: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="pending">{t.statusPending}</option><option value="approved">{t.statusApproved}</option><option value="rejected">{t.statusRejected}</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.notes}</label><textarea value={editingRequestData.notes || ''} onChange={(e) => setEditingRequestData({ ...editingRequestData, notes: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">{t.progress}</label><div className="flex gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editingRequestData.responseReceived} onChange={(e) => setEditingRequestData({ ...editingRequestData, responseReceived: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.response}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editingRequestData.specReceived} onChange={(e) => setEditingRequestData({ ...editingRequestData, specReceived: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.spec}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editingRequestData.sampleReceived} onChange={(e) => setEditingRequestData({ ...editingRequestData, sampleReceived: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.sample}</span></label></div></div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl"><button onClick={() => { setSelectedRequest(null); setEditingRequestData(null); }} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button><button onClick={saveRequestChanges} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.saveChanges}</button></div>
          </div>
        </div>
      )}

      {showNewSupplierModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewSupplierModal(false)} />
          <div className="relative bg-white rounded-xl w-full max-w-lg mx-4 shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100"><h2 className="text-lg font-semibold text-gray-900">{t.newSupplierTitle}</h2><button onClick={() => setShowNewSupplierModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.companyName}</label><input type="text" value={newSupplier.name} onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.country}</label><input type="text" value={newSupplier.country} onChange={(e) => setNewSupplier({ ...newSupplier, country: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.specialties}</label><input type="text" value={newSupplier.specialties} onChange={(e) => setNewSupplier({ ...newSupplier, specialties: e.target.value })} placeholder={t.separatedByCommas} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.certifications}</label><input type="text" value={newSupplier.certifications} onChange={(e) => setNewSupplier({ ...newSupplier, certifications: e.target.value })} placeholder={t.separatedByCommas} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contactEmail}</label><input type="email" value={newSupplier.contact} onChange={(e) => setNewSupplier({ ...newSupplier, contact: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl"><button onClick={() => setShowNewSupplierModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button><button onClick={handleAddSupplier} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.add}</button></div>
          </div>
        </div>
      )}

      {showNewIngredientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNewIngredientModal(false)} />
          <div className="relative bg-white rounded-xl w-full max-w-2xl mx-4 shadow-xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100"><h2 className="text-lg font-semibold text-gray-900">{t.addIngredient}</h2><button onClick={() => setShowNewIngredientModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.ingredient}</label><input type="text" value={newIngredient.name} onChange={(e) => setNewIngredient({ ...newIngredient, name: e.target.value })} placeholder="Erwtenproteïne Isolaat 85%" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.category}</label><select value={newIngredient.category} onChange={(e) => setNewIngredient({ ...newIngredient, category: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="">Selecteer...</option>{categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.internalSku}</label><input type="text" value={newIngredient.internalSku} onChange={(e) => setNewIngredient({ ...newIngredient, internalSku: e.target.value })} placeholder="PPI-001" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative"><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.origin}</label>
                  <div className="flex flex-wrap gap-1 p-2 border border-gray-300 rounded-lg min-h-[42px]">
                    {newIngredient.origins.map((o, i) => <span key={i} className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded flex items-center gap-1">{o}<button type="button" onClick={() => setNewIngredient({ ...newIngredient, origins: newIngredient.origins.filter((_, idx) => idx !== i) })} className="hover:text-green-600">×</button></span>)}
                    <input type="text" value={originSearchQuery} onChange={(e) => { setOriginSearchQuery(e.target.value); setShowOriginDropdown(true); }} onFocus={() => setShowOriginDropdown(true)} onBlur={() => setTimeout(() => setShowOriginDropdown(false), 200)} placeholder={newIngredient.origins.length ? '' : language === 'nl' ? 'Zoek land of continent...' : language === 'en' ? 'Search country or continent...' : 'Land oder Kontinent suchen...'} className="flex-1 min-w-[100px] text-sm outline-none" />
                  </div>
                  {showOriginDropdown && (
                    <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">
                      <div className="px-3 py-1.5 text-xs font-medium text-gray-500 bg-gray-50">{language === 'nl' ? 'Continenten' : language === 'en' ? 'Continents' : 'Kontinente'}</div>
                      {continents.filter(c => c.toLowerCase().includes(originSearchQuery.toLowerCase()) && !newIngredient.origins.includes(c)).map(c => <button key={c} onClick={() => { setNewIngredient({ ...newIngredient, origins: [...newIngredient.origins, c] }); setOriginSearchQuery(''); }} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{c}</button>)}
                      <div className="px-3 py-1.5 text-xs font-medium text-gray-500 bg-gray-50">{language === 'nl' ? 'Landen' : language === 'en' ? 'Countries' : 'Länder'}</div>
                      {countries.filter(c => c.toLowerCase().includes(originSearchQuery.toLowerCase()) && !newIngredient.origins.includes(c)).slice(0, 15).map(c => <button key={c} onClick={() => { setNewIngredient({ ...newIngredient, origins: [...newIngredient.origins, c] }); setOriginSearchQuery(''); }} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{c}</button>)}
                    </div>
                  )}
                </div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.packagingSize}</label><div className="flex gap-2"><input type="number" value={newIngredient.packagingAmount} onChange={(e) => setNewIngredient({ ...newIngredient, packagingAmount: e.target.value })} placeholder="25" className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm" /><select value={newIngredient.packagingVolumeUnit} onChange={(e) => setNewIngredient({ ...newIngredient, packagingVolumeUnit: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">{volumeUnits.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}</select><select value={newIngredient.packagingType} onChange={(e) => setNewIngredient({ ...newIngredient, packagingType: e.target.value })} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm">{packagingTypes.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}</select></div></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.shelfLife}</label><div className="flex gap-2"><input type="number" value={newIngredient.shelfLifeAmount} onChange={(e) => setNewIngredient({ ...newIngredient, shelfLifeAmount: e.target.value })} placeholder="24" className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm" /><select value={newIngredient.shelfLifeUnit} onChange={(e) => setNewIngredient({ ...newIngredient, shelfLifeUnit: e.target.value })} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm">{shelfLifeUnits.map(u => <option key={u.id} value={u.name}>{u[language] || u.en}</option>)}</select></div></div>
              <div className="col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.storageConditions}</label><div className="relative"><div className="flex flex-wrap gap-1 p-2 border border-gray-300 rounded-lg min-h-[42px] cursor-pointer" onClick={() => setShowStorageDropdown(!showStorageDropdown)}>{newIngredient.storageConditions.map(id => { const opt = storageConditionOptions.find(o => o.id === id); return opt ? <span key={id} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded flex items-center gap-1">{opt[language] || opt.en}<button type="button" onClick={(e) => { e.stopPropagation(); setNewIngredient({ ...newIngredient, storageConditions: newIngredient.storageConditions.filter(x => x !== id) }); }} className="hover:text-blue-600">×</button></span> : null; })}{newIngredient.storageConditions.length === 0 && <span className="text-sm text-gray-400">{t.storageConditions}...</span>}</div>{showStorageDropdown && <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-auto">{storageConditionOptions.filter(opt => !newIngredient.storageConditions.includes(opt.id)).map(opt => <button key={opt.id} onClick={() => setNewIngredient({ ...newIngredient, storageConditions: [...newIngredient.storageConditions, opt.id] })} className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50">{opt[language] || opt.en}</button>)}</div>}</div></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.allergens}</label><div className="flex flex-wrap gap-3">{allergenOptions.map(a => <label key={a} className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={newIngredient.allergens.includes(a)} onChange={() => setNewIngredient({ ...newIngredient, allergens: newIngredient.allergens.includes(a) ? newIngredient.allergens.filter(x => x !== a) : [...newIngredient.allergens, a] })} className="w-4 h-4 text-red-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{a}</span></label>)}</div></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.cultivationType}</label><div className="flex gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="newCultivationType" checked={newIngredient.cultivationType === 'biologisch'} onChange={() => setNewIngredient({ ...newIngredient, cultivationType: 'biologisch' })} className="w-4 h-4 text-green-600 border-gray-300" /><span className="text-sm text-gray-700">{t.biological}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="newCultivationType" checked={newIngredient.cultivationType === 'conventioneel'} onChange={() => setNewIngredient({ ...newIngredient, cultivationType: 'conventioneel' })} className="w-4 h-4 text-green-600 border-gray-300" /><span className="text-sm text-gray-700">{t.conventional}</span></label></div></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.certifications}</label><div className="flex flex-wrap gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={newIngredient.kosher} onChange={(e) => setNewIngredient({ ...newIngredient, kosher: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.kosher}</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={newIngredient.halal} onChange={(e) => setNewIngredient({ ...newIngredient, halal: e.target.checked })} className="w-4 h-4 text-green-600 border-gray-300 rounded" /><span className="text-sm text-gray-700">{t.halal}</span></label></div></div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl"><button onClick={() => setShowNewIngredientModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button><button onClick={handleAddIngredient} disabled={!newIngredient.name || !newIngredient.category} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed">{t.add}</button></div>
          </div>
        </div>
      )}

      {showAddSupplierToIngredient && selectedIngredient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowAddSupplierToIngredient(false)} />
          <div className="relative bg-white rounded-xl w-full max-w-lg mx-4 shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100"><h2 className="text-lg font-semibold text-gray-900">{t.addSupplierLink}</h2><button onClick={() => setShowAddSupplierToIngredient(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.supplier}</label><SingleSupplierDropdown options={suppliers} selected={newSupplierLink.supplierId} onChange={(id) => setNewSupplierLink({ ...newSupplierLink, supplierId: id })} placeholder={t.selectSuppliers} excludeIds={selectedIngredient.suppliers.map(s => s.supplierId)} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.supplierSku}</label><input type="text" value={newSupplierLink.supplierSku} onChange={(e) => setNewSupplierLink({ ...newSupplierLink, supplierSku: e.target.value })} placeholder="BN-PPI-85" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.price}</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">€</span><input type="number" step="0.01" value={newSupplierLink.price} onChange={(e) => setNewSupplierLink({ ...newSupplierLink, price: e.target.value })} placeholder="4.50" className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm" /></div></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.moq}</label><input type="text" value={newSupplierLink.moq} onChange={(e) => setNewSupplierLink({ ...newSupplierLink, moq: e.target.value })} placeholder="500 KG" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.leadTime}</label><input type="text" value={newSupplierLink.leadTime} onChange={(e) => setNewSupplierLink({ ...newSupplierLink, leadTime: e.target.value })} placeholder="3 weken" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{t.origin}</label><input type="text" value={newSupplierLink.origin} onChange={(e) => setNewSupplierLink({ ...newSupplierLink, origin: e.target.value })} placeholder="Duitsland" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl"><button onClick={() => setShowAddSupplierToIngredient(false)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button><button onClick={handleAddSupplierToIngredient} disabled={!newSupplierLink.supplierId} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed">{t.add}</button></div>
          </div>
        </div>
      )}

      {/* Project Edit Modal */}
      {editingProject && editedProjectData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setEditingProject(null)} />
          <div className="relative bg-white rounded-xl w-full max-w-md mx-4 shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">{t.editProject}</h2>
              <button onClick={() => setEditingProject(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.project}</label>
                <input type="text" value={editedProjectData.name || ''} onChange={(e) => setEditedProjectData({ ...editedProjectData, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.startDate}</label>
                  <input type="date" value={editedProjectData.startDate || ''} onChange={(e) => setEditedProjectData({ ...editedProjectData, startDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.endDate}</label>
                  <input type="date" value={editedProjectData.endDate || ''} onChange={(e) => setEditedProjectData({ ...editedProjectData, endDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl">
              <button onClick={() => setEditingProject(null)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button>
              <button onClick={() => handleUpdateProject(editingProject, editedProjectData)} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* Task Edit Modal */}
      {editingTask && editedTaskData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setEditingTask(null)} />
          <div className="relative bg-white rounded-xl w-full max-w-md mx-4 shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">{t.editTask}</h2>
              <button onClick={() => setEditingTask(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.taskName}</label>
                <input type="text" value={editedTaskData.text || ''} onChange={(e) => setEditedTaskData({ ...editedTaskData, text: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.project} <span className="text-gray-400 font-normal">({language === 'nl' ? 'optioneel' : 'optional'})</span></label>
                <select value={editedTaskData.project || ''} onChange={(e) => setEditedTaskData({ ...editedTaskData, project: e.target.value || null })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">{language === 'nl' ? 'Geen project' : 'No project'}</option>
                  {projects.filter(p => !p.archived).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.dueDate} <span className="text-gray-400 font-normal">({language === 'nl' ? 'optioneel' : 'optional'})</span></label>
                <input type="date" value={editedTaskData.dueDate || ''} onChange={(e) => setEditedTaskData({ ...editedTaskData, dueDate: e.target.value || null })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl">
              <button onClick={() => setEditingTask(null)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button>
              <button onClick={handleSaveTask} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Reason Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowRejectModal(false)} />
          <div className="relative bg-white rounded-xl w-full max-w-md mx-4 shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">{t.statusRejected}</h2>
              <button onClick={() => setShowRejectModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.selectReason}</label>
                <select value={selectedRejectReason} onChange={(e) => setSelectedRejectReason(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">{t.selectReason}...</option>
                  {rejectionReasons.map(reason => (
                    <option key={reason.id} value={reason.id}>{reason.text}</option>
                  ))}
                  <option value="other">{t.otherReason}</option>
                </select>
              </div>
              {selectedRejectReason === 'other' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.specifyReason}</label>
                  <textarea value={customRejectReason} onChange={(e) => setCustomRejectReason(e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none" placeholder={t.specifyReason} />
                </div>
              )}
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-xl">
              <button onClick={() => setShowRejectModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600">{t.cancel}</button>
              <button onClick={handleConfirmReject} disabled={!selectedRejectReason || (selectedRejectReason === 'other' && !customRejectReason.trim())} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed">{t.confirmReject}</button>
            </div>
          </div>
        </div>
      )}

      {/* Tutorial Modal */}
      {showTutorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowTutorial(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
            {/* Progress bar */}
            <div className="h-1 bg-gray-100">
              <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${((tutorialStep + 1) / tutorialSteps.length) * 100}%` }} />
            </div>
            
            <div className="p-8 text-center">
              {/* Icon */}
              <div className="mb-6">
                {typeof tutorialSteps[tutorialStep].icon === 'string' ? (
                  <span className="text-5xl">{tutorialSteps[tutorialStep].icon}</span>
                ) : (
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center">
                    {React.createElement(tutorialSteps[tutorialStep].icon, { size: 32, className: 'text-green-600' })}
                  </div>
                )}
              </div>
              
              {/* Content */}
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {t[`tutorial${tutorialSteps[tutorialStep].key.charAt(0).toUpperCase() + tutorialSteps[tutorialStep].key.slice(1)}`]}
              </h2>
              <p className="text-gray-500 mb-8">
                {t[`tutorial${tutorialSteps[tutorialStep].key.charAt(0).toUpperCase() + tutorialSteps[tutorialStep].key.slice(1)}Desc`]}
              </p>
              
              {/* Step indicators */}
              <div className="flex justify-center gap-1.5 mb-8">
                {tutorialSteps.map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === tutorialStep ? 'bg-green-500' : i < tutorialStep ? 'bg-green-200' : 'bg-gray-200'}`} />
                ))}
              </div>
              
              {/* Buttons */}
              <div className="flex gap-3">
                {tutorialStep > 0 && (
                  <button onClick={() => setTutorialStep(tutorialStep - 1)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                    {t.previous}
                  </button>
                )}
                {tutorialStep === 0 && (
                  <button onClick={() => setShowTutorial(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                    {t.skipTutorial}
                  </button>
                )}
                {tutorialStep < tutorialSteps.length - 1 ? (
                  <button onClick={() => {
                    const nextStep = tutorialSteps[tutorialStep + 1];
                    if (nextStep.tab) setActiveTab(nextStep.tab);
                    setTutorialStep(tutorialStep + 1);
                  }} className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                    {t.next}
                  </button>
                ) : (
                  <button onClick={() => { setShowTutorial(false); setTutorialStep(0); setActiveTab('dashboard'); }} className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                    {t.finish}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Overlay */}
      {showWelcomeOverlay && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
            {/* Close button */}
            <button onClick={() => setShowWelcomeOverlay(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-10">
              <X size={20} className="text-gray-500" />
            </button>
            
            {/* Header */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 px-8 pt-10 pb-8 text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">N</span>
              </div>
              <h1 className="text-2xl font-bold mb-2">{t.welcomeTitle}</h1>
              <p className="text-green-100">{t.welcomeSubtitle}</p>
            </div>
            
            {/* Points */}
            <div className="px-8 py-6 space-y-5">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 size={20} className="text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.welcomePoint1Title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{t.welcomePoint1Desc}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.welcomePoint2Title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{t.welcomePoint2Desc}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={20} className="text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.welcomePoint3Title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{t.welcomePoint3Desc}</p>
                </div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="px-8 pb-8">
              <button onClick={() => setShowWelcomeOverlay(false)} className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors">
                {t.welcomeGetStarted} →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ChevronLeft = ({ size = 24, className = '' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15 18-6-6 6-6"/></svg>;

