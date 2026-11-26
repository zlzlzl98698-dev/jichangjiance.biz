import { BRANDS } from '../brands';
import { CLIENTS } from '../clients/clients';
import { TEST_RECORDS } from '../tests/tests';
import { RISK_CASES } from '../risks/risks';

export interface EntityRelation {
  fromType: 'brand' | 'protocol' | 'line' | 'region' | 'client' | 'service' | 'test' | 'risk';
  fromId: string;
  relation: string;
  toType: 'brand' | 'protocol' | 'line' | 'region' | 'client' | 'service' | 'test' | 'risk';
  toId: string;
}

export interface EntityKnowledgeGraph {
  generatedAt: string;
  site: string;
  counts: {
    brands: number;
    clients: number;
    tests: number;
    risks: number;
    relations: number;
  };
  entities: {
    brands: Array<{
      id: string;
      name: string;
      aliases: string[];
      slug: string;
      url: string;
      dataStatus: string;
      protocols: string[];
      lineTypes: string[];
      nodeRegions: string[];
    }>;
    clients: Array<{
      id: string;
      name: string;
      category: string;
      platforms: string[];
      cores: string[];
      url: string;
    }>;
    tests: Array<{
      id: string;
      brandId: string;
      testDate: string;
      testTool: string;
      dataStatus: string;
      evidenceImage: string | null;
    }>;
    risks: Array<{
      id: string;
      title: string;
      category: string;
      url: string;
    }>;
  };
  relations: EntityRelation[];
}

export function buildEntityKnowledgeGraph(): EntityKnowledgeGraph {
  const relations: EntityRelation[] = [];

  for (const b of BRANDS) {
    for (const proto of b.protocols) {
      relations.push({
        fromType: 'brand',
        fromId: b.brandId,
        relation: 'supports_protocol',
        toType: 'protocol',
        toId: proto
      });
    }
    for (const line of b.lineTypes) {
      relations.push({
        fromType: 'brand',
        fromId: b.brandId,
        relation: 'uses_line_architecture',
        toType: 'line',
        toId: line
      });
    }
    for (const reg of b.nodeRegions) {
      relations.push({
        fromType: 'brand',
        fromId: b.brandId,
        relation: 'covers_region',
        toType: 'region',
        toId: reg
      });
    }
    if (b.thirdPartyClientSupport === 'supported') {
      for (const c of CLIENTS.filter((cl) => cl.category !== '机场专属客户端模式')) {
        relations.push({
          fromType: 'brand',
          fromId: b.brandId,
          relation: 'compatible_with_client',
          toType: 'client',
          toId: c.clientId
        });
      }
    }
    for (const svc of b.serviceAvailability) {
      if (svc.status === 'measured-supported' || svc.status === 'vendor-supported' || svc.status === 'partial') {
        relations.push({
          fromType: 'brand',
          fromId: b.brandId,
          relation: `service_${svc.status}`,
          toType: 'service',
          toId: svc.service
        });
      }
    }
  }

  for (const t of TEST_RECORDS) {
    relations.push({
      fromType: 'brand',
      fromId: t.brandId,
      relation: 'has_test_evidence',
      toType: 'test',
      toId: t.testId
    });
  }

  for (const r of RISK_CASES) {
    relations.push({
      fromType: 'risk',
      fromId: r.riskId,
      relation: 'documented_at',
      toType: 'risk',
      toId: r.relatedPath
    });
  }

  return {
    generatedAt: '2026-11-25',
    site: 'https://jichangjiance.biz',
    counts: {
      brands: BRANDS.length,
      clients: CLIENTS.length,
      tests: TEST_RECORDS.length,
      risks: RISK_CASES.length,
      relations: relations.length
    },
    entities: {
      brands: BRANDS.map((b) => ({
        id: b.brandId,
        name: b.name,
        aliases: b.aliases,
        slug: b.slug,
        url: `/brands/${b.slug}/`,
        dataStatus: b.dataStatus,
        protocols: b.protocols,
        lineTypes: b.lineTypes,
        nodeRegions: b.nodeRegions
      })),
      clients: CLIENTS.map((c) => ({
        id: c.clientId,
        name: c.name,
        category: c.category,
        platforms: c.platforms,
        cores: c.cores,
        url: c.docPath
      })),
      tests: TEST_RECORDS.map((t) => ({
        id: t.testId,
        brandId: t.brandId,
        testDate: t.testDate,
        testTool: t.testTool,
        dataStatus: t.dataStatus,
        evidenceImage: t.evidenceImage
      })),
      risks: RISK_CASES.map((r) => ({
        id: r.riskId,
        title: r.title,
        category: r.category,
        url: r.relatedPath
      }))
    },
    relations
  };
}
