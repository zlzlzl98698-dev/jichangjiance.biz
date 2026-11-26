import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './custom.css';

import AffiliateDisclosure from './components/AffiliateDisclosure.vue';
import BrandCard from './components/BrandCard.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import BrandProfile from './components/BrandProfile.vue';
import PricingTable from './components/PricingTable.vue';
import LatencyChart from './components/LatencyChart.vue';
import SpeedReport from './components/SpeedReport.vue';
import PacketLossChart from './components/PacketLossChart.vue';
import TestMetadata from './components/TestMetadata.vue';
import ServiceAvailabilityMatrix from './components/ServiceAvailabilityMatrix.vue';
import NetworkDiagram from './components/NetworkDiagram.vue';
import EvidenceSource from './components/EvidenceSource.vue';
import ClientCompatibility from './components/ClientCompatibility.vue';
import TestHistory from './components/TestHistory.vue';
import ComparisonTable from './components/ComparisonTable.vue';
import RelatedDocuments from './components/RelatedDocuments.vue';
import LabDiagnosticTool from './components/LabDiagnosticTool.vue';
import HomePortal from './components/HomePortal.vue';
import AutoBacklinkIndex from './components/AutoBacklinkIndex.vue';
import PlanCards from './components/PlanCards.vue';
import FaqAccordion from './components/FaqAccordion.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateDisclosure', AffiliateDisclosure);
    app.component('BrandCard', BrandCard);
    app.component('BrandDirectory', BrandDirectory);
    app.component('BrandProfile', BrandProfile);
    app.component('PricingTable', PricingTable);
    app.component('LatencyChart', LatencyChart);
    app.component('SpeedReport', SpeedReport);
    app.component('PacketLossChart', PacketLossChart);
    app.component('TestMetadata', TestMetadata);
    app.component('ServiceAvailabilityMatrix', ServiceAvailabilityMatrix);
    app.component('NetworkDiagram', NetworkDiagram);
    app.component('EvidenceSource', EvidenceSource);
    app.component('ClientCompatibility', ClientCompatibility);
    app.component('TestHistory', TestHistory);
    app.component('ComparisonTable', ComparisonTable);
    app.component('RelatedDocuments', RelatedDocuments);
    app.component('LabDiagnosticTool', LabDiagnosticTool);
    app.component('HomePortal', HomePortal);
    app.component('AutoBacklinkIndex', AutoBacklinkIndex);
    app.component('PlanCards', PlanCards);
    app.component('FaqAccordion', FaqAccordion);
  }
} satisfies Theme;
