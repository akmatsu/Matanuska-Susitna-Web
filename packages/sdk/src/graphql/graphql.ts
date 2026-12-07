/* eslint-disable */
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type DocumentCollectionWhereUniqueInput = {
  id?: string | number | null | undefined;
  title?: string | null | undefined;
};

export type DocumentOrderByInput = {
  accessibilityNotes?: OrderDirection | null | undefined;
  description?: OrderDirection | null | undefined;
  editorNotes?: OrderDirection | null | undefined;
  id?: OrderDirection | null | undefined;
  status?: OrderDirection | null | undefined;
  title?: OrderDirection | null | undefined;
};

export type OrderDirection =
  | 'asc'
  | 'desc';

export type DocumentCollectionDisplayFragment = { title: string | null, documents: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'DocumentButtonFragment': DocumentButtonFragment } }
  )> | null } & { ' $fragmentName'?: 'DocumentCollectionDisplayFragment' };

export type DocumentButtonFragment = { title: string | null, tagsCount: number | null, file: { url: string, filename: string, filesize: number } | null } & { ' $fragmentName'?: 'DocumentButtonFragment' };

export type GetDocumentCollectionQueryVariables = Exact<{
  id: string | number;
  orderBy: Array<DocumentOrderByInput> | DocumentOrderByInput;
  take?: number | null | undefined;
  skip?: number | null | undefined;
}>;


export type GetDocumentCollectionQuery = { documentCollection: { id: string, title: string | null, documentsCount: number | null, documents: Array<(
      { id: string }
      & { ' $fragmentRefs'?: { 'DocumentLinkFragment': DocumentLinkFragment } }
    )> | null } | null };

export type GetInternalLinkDataQueryVariables = Exact<{
  id: string | number;
  list: string;
}>;


export type GetInternalLinkDataQuery = { getInternalLink:
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, file: { url: string } | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, slug: string | null }
    | { title: string | null, url: string | null }
    | Record<PropertyKey, never>
   | null };

type BasePageInfo_AssemblyDistrict_Fragment = (
  { __typename: 'AssemblyDistrict', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_AssemblyDistrict_Fragment': PageBody_AssemblyDistrict_Fragment;'HeroImage_AssemblyDistrict_Fragment': HeroImage_AssemblyDistrict_Fragment;'PageEvents_AssemblyDistrict_Fragment': PageEvents_AssemblyDistrict_Fragment;'PagePublicNotices_AssemblyDistrict_Fragment': PagePublicNotices_AssemblyDistrict_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_AssemblyDistrict_Fragment' };

type BasePageInfo_Board_Fragment = (
  { __typename: 'Board', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Board_Fragment': PageBody_Board_Fragment;'HeroImage_Board_Fragment': HeroImage_Board_Fragment;'PageEvents_Board_Fragment': PageEvents_Board_Fragment;'PagePublicNotices_Board_Fragment': PagePublicNotices_Board_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Board_Fragment' };

type BasePageInfo_Community_Fragment = (
  { __typename: 'Community', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Community_Fragment': PageBody_Community_Fragment;'HeroImage_Community_Fragment': HeroImage_Community_Fragment;'PageEvents_Community_Fragment': PageEvents_Community_Fragment;'PagePublicNotices_Community_Fragment': PagePublicNotices_Community_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Community_Fragment' };

type BasePageInfo_Event_Fragment = (
  { __typename: 'Event', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Event_Fragment': PageBody_Event_Fragment;'HeroImage_Event_Fragment': HeroImage_Event_Fragment;'PageEvents_Event_Fragment': PageEvents_Event_Fragment;'PagePublicNotices_Event_Fragment': PagePublicNotices_Event_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Event_Fragment' };

type BasePageInfo_Facility_Fragment = (
  { __typename: 'Facility', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Facility_Fragment': PageBody_Facility_Fragment;'HeroImage_Facility_Fragment': HeroImage_Facility_Fragment;'PageEvents_Facility_Fragment': PageEvents_Facility_Fragment;'PagePublicNotices_Facility_Fragment': PagePublicNotices_Facility_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Facility_Fragment' };

type BasePageInfo_OrgUnit_Fragment = (
  { __typename: 'OrgUnit', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_OrgUnit_Fragment': PageBody_OrgUnit_Fragment;'HeroImage_OrgUnit_Fragment': HeroImage_OrgUnit_Fragment;'PageEvents_OrgUnit_Fragment': PageEvents_OrgUnit_Fragment;'PagePublicNotices_OrgUnit_Fragment': PagePublicNotices_OrgUnit_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_OrgUnit_Fragment' };

type BasePageInfo_Park_Fragment = (
  { __typename: 'Park', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Park_Fragment': PageBody_Park_Fragment;'HeroImage_Park_Fragment': HeroImage_Park_Fragment;'PageEvents_Park_Fragment': PageEvents_Park_Fragment;'PagePublicNotices_Park_Fragment': PagePublicNotices_Park_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Park_Fragment' };

type BasePageInfo_Plan_Fragment = (
  { __typename: 'Plan', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, effort: { ' $fragmentRefs'?: { 'ExternalActionFieldsFragment': ExternalActionFieldsFragment } } | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Plan_Fragment': PageBody_Plan_Fragment;'HeroImage_Plan_Fragment': HeroImage_Plan_Fragment;'PageEvents_Plan_Fragment': PageEvents_Plan_Fragment;'PagePublicNotices_Plan_Fragment': PagePublicNotices_Plan_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Plan_Fragment' };

type BasePageInfo_Policy_Fragment = (
  { __typename: 'Policy', id: string, hideSideNav: boolean | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Policy_Fragment': PageBody_Policy_Fragment;'HeroImage_Policy_Fragment': HeroImage_Policy_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Policy_Fragment' };

type BasePageInfo_PublicNotice_Fragment = (
  { __typename: 'PublicNotice', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_PublicNotice_Fragment': PageBody_PublicNotice_Fragment;'HeroImage_PublicNotice_Fragment': HeroImage_PublicNotice_Fragment;'PageEvents_PublicNotice_Fragment': PageEvents_PublicNotice_Fragment;'PagePublicNotices_PublicNotice_Fragment': PagePublicNotices_PublicNotice_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_PublicNotice_Fragment' };

type BasePageInfo_Service_Fragment = (
  { __typename: 'Service', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, primaryContact: { ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } } | null, primaryAction: { ' $fragmentRefs'?: { 'ExternalActionFieldsFragment': ExternalActionFieldsFragment } } | null, secondaryActions: Array<{ ' $fragmentRefs'?: { 'ExternalActionFieldsFragment': ExternalActionFieldsFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Service_Fragment': PageBody_Service_Fragment;'HeroImage_Service_Fragment': HeroImage_Service_Fragment;'PageEvents_Service_Fragment': PageEvents_Service_Fragment;'PagePublicNotices_Service_Fragment': PagePublicNotices_Service_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Service_Fragment' };

type BasePageInfo_Topic_Fragment = (
  { __typename: 'Topic', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Topic_Fragment': PageBody_Topic_Fragment;'HeroImage_Topic_Fragment': HeroImage_Topic_Fragment;'PageEvents_Topic_Fragment': PageEvents_Topic_Fragment;'PagePublicNotices_Topic_Fragment': PagePublicNotices_Topic_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Topic_Fragment' };

type BasePageInfo_TopicDraft_Fragment = (
  { __typename: 'TopicDraft', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_TopicDraft_Fragment': PageBody_TopicDraft_Fragment;'HeroImage_TopicDraft_Fragment': HeroImage_TopicDraft_Fragment;'PageEvents_TopicDraft_Fragment': PageEvents_TopicDraft_Fragment;'PagePublicNotices_TopicDraft_Fragment': PagePublicNotices_TopicDraft_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_TopicDraft_Fragment' };

type BasePageInfo_Trail_Fragment = (
  { __typename: 'Trail', id: string, hideSideNav: boolean | null, topics: Array<{ ' $fragmentRefs'?: { 'TopicListFragment': TopicListFragment } }> | null, communities: Array<{ ' $fragmentRefs'?: { 'PageList_Community_Fragment': PageList_Community_Fragment } }> | null, orgUnits: Array<{ ' $fragmentRefs'?: { 'PageList_OrgUnit_Fragment': PageList_OrgUnit_Fragment } }> | null, assemblyDistricts: Array<{ ' $fragmentRefs'?: { 'PageList_AssemblyDistrict_Fragment': PageList_AssemblyDistrict_Fragment } }> | null, services: Array<{ ' $fragmentRefs'?: { 'PageList_Service_Fragment': PageList_Service_Fragment } }> | null, plans: Array<{ ' $fragmentRefs'?: { 'PageList_Plan_Fragment': PageList_Plan_Fragment } }> | null, actions: Array<{ ' $fragmentRefs'?: { 'ActionListFragment': ActionListFragment } }> | null, contacts: Array<{ ' $fragmentRefs'?: { 'ContactListFragment': ContactListFragment } }> | null, documents: Array<{ ' $fragmentRefs'?: { 'DocumentListFragment': DocumentListFragment } }> | null }
  & { ' $fragmentRefs'?: { 'PageBody_Trail_Fragment': PageBody_Trail_Fragment;'HeroImage_Trail_Fragment': HeroImage_Trail_Fragment;'PageEvents_Trail_Fragment': PageEvents_Trail_Fragment;'PagePublicNotices_Trail_Fragment': PagePublicNotices_Trail_Fragment } }
) & { ' $fragmentName'?: 'BasePageInfo_Trail_Fragment' };

export type BasePageInfoFragment =
  | BasePageInfo_AssemblyDistrict_Fragment
  | BasePageInfo_Board_Fragment
  | BasePageInfo_Community_Fragment
  | BasePageInfo_Event_Fragment
  | BasePageInfo_Facility_Fragment
  | BasePageInfo_OrgUnit_Fragment
  | BasePageInfo_Park_Fragment
  | BasePageInfo_Plan_Fragment
  | BasePageInfo_Policy_Fragment
  | BasePageInfo_PublicNotice_Fragment
  | BasePageInfo_Service_Fragment
  | BasePageInfo_Topic_Fragment
  | BasePageInfo_TopicDraft_Fragment
  | BasePageInfo_Trail_Fragment
;

export type ContactFieldsFragment = { id: string, name: string | null, phone: string | null, email: string | null, title: string | null, fax: string | null, website: { label: string | null, url: { url: string | null, title: string | null } | null } | null } & { ' $fragmentName'?: 'ContactFieldsFragment' };

export type DocumentLinkFragment = { title: string | null, tagsCount: number | null, file: { filename: string, url: string } | null } & { ' $fragmentName'?: 'DocumentLinkFragment' };

export type ActionFieldsFragment = { id: string, label: string | null, item:
    | { __typename: 'AssemblyDistrict', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Board', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'BoardPage', id: string, title: string | null, description: string | null }
    | { __typename: 'Community', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Document', id: string, title: string | null, description: string | null, file: { url: string } | null }
    | { __typename: 'ElectionsPage', id: string, title: string | null, description: string | null }
    | { __typename: 'Facility', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'HomePage', id: string, title: string | null, description: string | null }
    | { __typename: 'OrgUnit', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Park', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Plan', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Policy', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'PublicNotice', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Service', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Topic', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Trail', id: string, slug: string | null, title: string | null, description: string | null }
    | { __typename: 'Url', id: string, url: string | null, title: string | null, description: string | null }
   | null } & { ' $fragmentName'?: 'ActionFieldsFragment' };

export type DistrictDetailFieldsFragment = { id: string, title: string | null, slug: string | null, description: string | null, memberName: string | null, photo: { file: { url: string } | null } | null } & { ' $fragmentName'?: 'DistrictDetailFieldsFragment' };

export type EventInfoFragment = { title: string | null, description: string | null, startDate: unknown } & { ' $fragmentName'?: 'EventInfoFragment' };

export type ExternalActionFieldsFragment = { id: string, label: string | null, url: { id: string, title: string | null, url: string | null } | null } & { ' $fragmentName'?: 'ExternalActionFieldsFragment' };

export type ActionListFragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'ActionFieldsFragment': ActionFieldsFragment } }
) & { ' $fragmentName'?: 'ActionListFragment' };

type PageBody_AssemblyDistrict_Fragment = { __typename: 'AssemblyDistrict', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_AssemblyDistrict_Fragment' };

type PageBody_Board_Fragment = { __typename: 'Board', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Board_Fragment' };

type PageBody_BoardPage_Fragment = { __typename: 'BoardPage', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_BoardPage_Fragment' };

type PageBody_Community_Fragment = { __typename: 'Community', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Community_Fragment' };

type PageBody_Event_Fragment = { __typename: 'Event', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Event_Fragment' };

type PageBody_Facility_Fragment = { __typename: 'Facility', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Facility_Fragment' };

type PageBody_OrgUnit_Fragment = { __typename: 'OrgUnit', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_OrgUnit_Fragment' };

type PageBody_Park_Fragment = { __typename: 'Park', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Park_Fragment' };

type PageBody_Plan_Fragment = { __typename: 'Plan', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Plan_Fragment' };

type PageBody_Policy_Fragment = { __typename: 'Policy', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Policy_Fragment' };

type PageBody_PublicNotice_Fragment = { __typename: 'PublicNotice', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_PublicNotice_Fragment' };

type PageBody_Service_Fragment = { __typename: 'Service', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Service_Fragment' };

type PageBody_Topic_Fragment = { __typename: 'Topic', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Topic_Fragment' };

type PageBody_TopicDraft_Fragment = { __typename: 'TopicDraft', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_TopicDraft_Fragment' };

type PageBody_Trail_Fragment = { __typename: 'Trail', title: string | null, body: string | null, description: string | null } & { ' $fragmentName'?: 'PageBody_Trail_Fragment' };

export type PageBodyFragment =
  | PageBody_AssemblyDistrict_Fragment
  | PageBody_Board_Fragment
  | PageBody_BoardPage_Fragment
  | PageBody_Community_Fragment
  | PageBody_Event_Fragment
  | PageBody_Facility_Fragment
  | PageBody_OrgUnit_Fragment
  | PageBody_Park_Fragment
  | PageBody_Plan_Fragment
  | PageBody_Policy_Fragment
  | PageBody_PublicNotice_Fragment
  | PageBody_Service_Fragment
  | PageBody_Topic_Fragment
  | PageBody_TopicDraft_Fragment
  | PageBody_Trail_Fragment
;

export type ContactListFragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'ContactFieldsFragment': ContactFieldsFragment } }
) & { ' $fragmentName'?: 'ContactListFragment' };

export type DistrictListFragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'DistrictDetailFieldsFragment': DistrictDetailFieldsFragment } }
) & { ' $fragmentName'?: 'DistrictListFragment' };

export type DocumentListFragment = (
  { id: string, title: string | null, file: { url: string } | null }
  & { ' $fragmentRefs'?: { 'DocumentLinkFragment': DocumentLinkFragment } }
) & { ' $fragmentName'?: 'DocumentListFragment' };

type PageEvents_AssemblyDistrict_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_AssemblyDistrict_Fragment' };

type PageEvents_Board_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Board_Fragment' };

type PageEvents_Community_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Community_Fragment' };

type PageEvents_Event_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Event_Fragment' };

type PageEvents_Facility_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Facility_Fragment' };

type PageEvents_OrgUnit_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_OrgUnit_Fragment' };

type PageEvents_Park_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Park_Fragment' };

type PageEvents_Plan_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Plan_Fragment' };

type PageEvents_PublicNotice_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_PublicNotice_Fragment' };

type PageEvents_Service_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Service_Fragment' };

type PageEvents_Topic_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Topic_Fragment' };

type PageEvents_TopicDraft_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_TopicDraft_Fragment' };

type PageEvents_Trail_Fragment = { events: Array<(
    { id: string }
    & { ' $fragmentRefs'?: { 'EventInfoFragment': EventInfoFragment } }
  )> | null } & { ' $fragmentName'?: 'PageEvents_Trail_Fragment' };

export type PageEventsFragment =
  | PageEvents_AssemblyDistrict_Fragment
  | PageEvents_Board_Fragment
  | PageEvents_Community_Fragment
  | PageEvents_Event_Fragment
  | PageEvents_Facility_Fragment
  | PageEvents_OrgUnit_Fragment
  | PageEvents_Park_Fragment
  | PageEvents_Plan_Fragment
  | PageEvents_PublicNotice_Fragment
  | PageEvents_Service_Fragment
  | PageEvents_Topic_Fragment
  | PageEvents_TopicDraft_Fragment
  | PageEvents_Trail_Fragment
;

type HeroImage_AssemblyDistrict_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_AssemblyDistrict_Fragment' };

type HeroImage_Board_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Board_Fragment' };

type HeroImage_BoardPage_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_BoardPage_Fragment' };

type HeroImage_Community_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Community_Fragment' };

type HeroImage_Event_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Event_Fragment' };

type HeroImage_Facility_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Facility_Fragment' };

type HeroImage_OrgUnit_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_OrgUnit_Fragment' };

type HeroImage_Park_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Park_Fragment' };

type HeroImage_Plan_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Plan_Fragment' };

type HeroImage_Policy_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Policy_Fragment' };

type HeroImage_PublicNotice_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_PublicNotice_Fragment' };

type HeroImage_Service_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Service_Fragment' };

type HeroImage_Topic_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Topic_Fragment' };

type HeroImage_TopicDraft_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_TopicDraft_Fragment' };

type HeroImage_Trail_Fragment = { heroImage: string | null } & { ' $fragmentName'?: 'HeroImage_Trail_Fragment' };

export type HeroImageFragment =
  | HeroImage_AssemblyDistrict_Fragment
  | HeroImage_Board_Fragment
  | HeroImage_BoardPage_Fragment
  | HeroImage_Community_Fragment
  | HeroImage_Event_Fragment
  | HeroImage_Facility_Fragment
  | HeroImage_OrgUnit_Fragment
  | HeroImage_Park_Fragment
  | HeroImage_Plan_Fragment
  | HeroImage_Policy_Fragment
  | HeroImage_PublicNotice_Fragment
  | HeroImage_Service_Fragment
  | HeroImage_Topic_Fragment
  | HeroImage_TopicDraft_Fragment
  | HeroImage_Trail_Fragment
;

type PageItem_AssemblyDistrict_Fragment = { __typename: 'AssemblyDistrict', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_AssemblyDistrict_Fragment' };

type PageItem_Board_Fragment = { __typename: 'Board', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Board_Fragment' };

type PageItem_Community_Fragment = { __typename: 'Community', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Community_Fragment' };

type PageItem_Event_Fragment = { __typename: 'Event', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Event_Fragment' };

type PageItem_Facility_Fragment = { __typename: 'Facility', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Facility_Fragment' };

type PageItem_OrgUnit_Fragment = { __typename: 'OrgUnit', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_OrgUnit_Fragment' };

type PageItem_Park_Fragment = { __typename: 'Park', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Park_Fragment' };

type PageItem_Plan_Fragment = { __typename: 'Plan', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Plan_Fragment' };

type PageItem_Policy_Fragment = { __typename: 'Policy', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Policy_Fragment' };

type PageItem_PublicNotice_Fragment = { __typename: 'PublicNotice', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_PublicNotice_Fragment' };

type PageItem_Service_Fragment = { __typename: 'Service', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Service_Fragment' };

type PageItem_Topic_Fragment = { __typename: 'Topic', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Topic_Fragment' };

type PageItem_TopicDraft_Fragment = { __typename: 'TopicDraft', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_TopicDraft_Fragment' };

type PageItem_Trail_Fragment = { __typename: 'Trail', title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'PageItem_Trail_Fragment' };

export type PageItemFragment =
  | PageItem_AssemblyDistrict_Fragment
  | PageItem_Board_Fragment
  | PageItem_Community_Fragment
  | PageItem_Event_Fragment
  | PageItem_Facility_Fragment
  | PageItem_OrgUnit_Fragment
  | PageItem_Park_Fragment
  | PageItem_Plan_Fragment
  | PageItem_Policy_Fragment
  | PageItem_PublicNotice_Fragment
  | PageItem_Service_Fragment
  | PageItem_Topic_Fragment
  | PageItem_TopicDraft_Fragment
  | PageItem_Trail_Fragment
;

type PageList_AssemblyDistrict_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_AssemblyDistrict_Fragment': PageItem_AssemblyDistrict_Fragment } }
) & { ' $fragmentName'?: 'PageList_AssemblyDistrict_Fragment' };

type PageList_Board_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Board_Fragment': PageItem_Board_Fragment } }
) & { ' $fragmentName'?: 'PageList_Board_Fragment' };

type PageList_Community_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Community_Fragment': PageItem_Community_Fragment } }
) & { ' $fragmentName'?: 'PageList_Community_Fragment' };

type PageList_Event_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Event_Fragment': PageItem_Event_Fragment } }
) & { ' $fragmentName'?: 'PageList_Event_Fragment' };

type PageList_Facility_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Facility_Fragment': PageItem_Facility_Fragment } }
) & { ' $fragmentName'?: 'PageList_Facility_Fragment' };

type PageList_OrgUnit_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_OrgUnit_Fragment': PageItem_OrgUnit_Fragment } }
) & { ' $fragmentName'?: 'PageList_OrgUnit_Fragment' };

type PageList_Park_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Park_Fragment': PageItem_Park_Fragment } }
) & { ' $fragmentName'?: 'PageList_Park_Fragment' };

type PageList_Plan_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Plan_Fragment': PageItem_Plan_Fragment } }
) & { ' $fragmentName'?: 'PageList_Plan_Fragment' };

type PageList_Policy_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Policy_Fragment': PageItem_Policy_Fragment } }
) & { ' $fragmentName'?: 'PageList_Policy_Fragment' };

type PageList_PublicNotice_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_PublicNotice_Fragment': PageItem_PublicNotice_Fragment } }
) & { ' $fragmentName'?: 'PageList_PublicNotice_Fragment' };

type PageList_Service_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Service_Fragment': PageItem_Service_Fragment } }
) & { ' $fragmentName'?: 'PageList_Service_Fragment' };

type PageList_Topic_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Topic_Fragment': PageItem_Topic_Fragment } }
) & { ' $fragmentName'?: 'PageList_Topic_Fragment' };

type PageList_TopicDraft_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_TopicDraft_Fragment': PageItem_TopicDraft_Fragment } }
) & { ' $fragmentName'?: 'PageList_TopicDraft_Fragment' };

type PageList_Trail_Fragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'PageItem_Trail_Fragment': PageItem_Trail_Fragment } }
) & { ' $fragmentName'?: 'PageList_Trail_Fragment' };

export type PageListFragment =
  | PageList_AssemblyDistrict_Fragment
  | PageList_Board_Fragment
  | PageList_Community_Fragment
  | PageList_Event_Fragment
  | PageList_Facility_Fragment
  | PageList_OrgUnit_Fragment
  | PageList_Park_Fragment
  | PageList_Plan_Fragment
  | PageList_Policy_Fragment
  | PageList_PublicNotice_Fragment
  | PageList_Service_Fragment
  | PageList_Topic_Fragment
  | PageList_TopicDraft_Fragment
  | PageList_Trail_Fragment
;

type PagePublicNotices_AssemblyDistrict_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_AssemblyDistrict_Fragment' };

type PagePublicNotices_Board_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Board_Fragment' };

type PagePublicNotices_Community_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Community_Fragment' };

type PagePublicNotices_Event_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Event_Fragment' };

type PagePublicNotices_Facility_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Facility_Fragment' };

type PagePublicNotices_OrgUnit_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_OrgUnit_Fragment' };

type PagePublicNotices_Park_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Park_Fragment' };

type PagePublicNotices_Plan_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Plan_Fragment' };

type PagePublicNotices_PublicNotice_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_PublicNotice_Fragment' };

type PagePublicNotices_Service_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Service_Fragment' };

type PagePublicNotices_Topic_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Topic_Fragment' };

type PagePublicNotices_TopicDraft_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_TopicDraft_Fragment' };

type PagePublicNotices_Trail_Fragment = { publicNotices: Array<(
    { id: string, urgency: number | null, publishAt: unknown }
    & { ' $fragmentRefs'?: { 'PublicNoticeFieldsFragment': PublicNoticeFieldsFragment } }
  )> | null } & { ' $fragmentName'?: 'PagePublicNotices_Trail_Fragment' };

export type PagePublicNoticesFragment =
  | PagePublicNotices_AssemblyDistrict_Fragment
  | PagePublicNotices_Board_Fragment
  | PagePublicNotices_Community_Fragment
  | PagePublicNotices_Event_Fragment
  | PagePublicNotices_Facility_Fragment
  | PagePublicNotices_OrgUnit_Fragment
  | PagePublicNotices_Park_Fragment
  | PagePublicNotices_Plan_Fragment
  | PagePublicNotices_PublicNotice_Fragment
  | PagePublicNotices_Service_Fragment
  | PagePublicNotices_Topic_Fragment
  | PagePublicNotices_TopicDraft_Fragment
  | PagePublicNotices_Trail_Fragment
;

export type ServiceListFragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'ServiceFieldsFragment': ServiceFieldsFragment } }
) & { ' $fragmentName'?: 'ServiceListFragment' };

export type TopicListFragment = (
  { id: string }
  & { ' $fragmentRefs'?: { 'TopicFieldsFragment': TopicFieldsFragment } }
) & { ' $fragmentName'?: 'TopicListFragment' };

export type PublicNoticeFieldsFragment = { id: string, title: string | null, description: string | null, slug: string | null, heroImage: string | null, urgency: number | null } & { ' $fragmentName'?: 'PublicNoticeFieldsFragment' };

export type PublicNoticeInfoFragment = { id: string, title: string | null, description: string | null, slug: string | null, heroImage: string | null, urgency: number | null } & { ' $fragmentName'?: 'PublicNoticeInfoFragment' };

export type ServiceFieldsFragment = { id: string, title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'ServiceFieldsFragment' };

export type TopicFieldsFragment = { id: string, title: string | null, slug: string | null, description: string | null } & { ' $fragmentName'?: 'TopicFieldsFragment' };

export type GetDocumentCollectionWidgetQueryVariables = Exact<{
  where: DocumentCollectionWhereUniqueInput;
}>;


export type GetDocumentCollectionWidgetQuery = { documentCollection: { ' $fragmentRefs'?: { 'DocumentCollectionDisplayFragment': DocumentCollectionDisplayFragment } } | null };

export const DocumentButtonFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentButton"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}}]} as unknown as DocumentNode<DocumentButtonFragment, unknown>;
export const DocumentCollectionDisplayFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentCollectionDisplay"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DocumentCollection"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"documents"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentButton"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentButton"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}}]} as unknown as DocumentNode<DocumentCollectionDisplayFragment, unknown>;
export const PageBodyFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageBody"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<PageBodyFragment, unknown>;
export const HeroImageFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"HeroImage"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heroImage"}}]}}]} as unknown as DocumentNode<HeroImageFragment, unknown>;
export const ContactFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContactFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contact"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"fax"}},{"kind":"Field","name":{"kind":"Name","value":"website"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}}]}}]} as unknown as DocumentNode<ContactFieldsFragment, unknown>;
export const ContactListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContactList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contact"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContactFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContactFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contact"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"fax"}},{"kind":"Field","name":{"kind":"Name","value":"website"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}}]}}]} as unknown as DocumentNode<ContactListFragment, unknown>;
export const DocumentLinkFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentLink"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}}]} as unknown as DocumentNode<DocumentLinkFragment, unknown>;
export const DocumentListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentLink"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentLink"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}}]} as unknown as DocumentNode<DocumentListFragment, unknown>;
export const EventInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EventInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Event"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}}]}}]} as unknown as DocumentNode<EventInfoFragment, unknown>;
export const PageEventsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageEvents"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithDefaultRelationships"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"events"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"take"},"value":{"kind":"IntValue","value":"4"}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"startDate"},"value":{"kind":"EnumValue","value":"desc"}}]}},{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"startDate"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"gte"},"value":{"kind":"Variable","name":{"kind":"Name","value":"now"}}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"EventInfo"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EventInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Event"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}}]}}]} as unknown as DocumentNode<PageEventsFragment, unknown>;
export const PublicNoticeFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublicNoticeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PublicNotice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"heroImage"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}}]}}]} as unknown as DocumentNode<PublicNoticeFieldsFragment, unknown>;
export const PagePublicNoticesFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PagePublicNotices"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithDefaultRelationships"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicNotices"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"take"},"value":{"kind":"IntValue","value":"5"}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"urgency"},"value":{"kind":"EnumValue","value":"desc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}},{"kind":"Field","name":{"kind":"Name","value":"publishAt"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublicNoticeFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublicNoticeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PublicNotice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"heroImage"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}}]}}]} as unknown as DocumentNode<PagePublicNoticesFragment, unknown>;
export const TopicFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TopicFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Topic"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<TopicFieldsFragment, unknown>;
export const TopicListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TopicList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Topic"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"TopicFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TopicFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Topic"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<TopicListFragment, unknown>;
export const PageItemFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<PageItemFragment, unknown>;
export const PageListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageItem"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<PageListFragment, unknown>;
export const ActionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Url"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ElectionsPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"HomePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]}}]} as unknown as DocumentNode<ActionFieldsFragment, unknown>;
export const ActionListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActionList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ActionFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Url"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ElectionsPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"HomePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]}}]} as unknown as DocumentNode<ActionListFragment, unknown>;
export const ExternalActionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExternalActionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"url"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode<ExternalActionFieldsFragment, unknown>;
export const BasePageInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BasePageInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageBody"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"HeroImage"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContactList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"documents"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentList"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageEvents"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PagePublicNotices"}},{"kind":"Field","name":{"kind":"Name","value":"hideSideNav"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithDefaultRelationships"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"topics"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TopicList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"communities"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"orgUnits"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"assemblyDistricts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"services"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"plans"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageList"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithActions"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"actions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"label"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ActionList"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Service"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"primaryContact"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContactList"}}]}},{"kind":"Field","name":{"kind":"Name","value":"primaryAction"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExternalActionFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"secondaryActions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExternalActionFields"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Plan"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"effort"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExternalActionFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContactFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contact"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"fax"}},{"kind":"Field","name":{"kind":"Name","value":"website"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentLink"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EventInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Event"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"startDate"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublicNoticeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PublicNotice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"heroImage"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TopicFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Topic"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Url"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ElectionsPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"HomePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageBody"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"HeroImage"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heroImage"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContactList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contact"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContactFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentLink"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageEvents"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithDefaultRelationships"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"events"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"take"},"value":{"kind":"IntValue","value":"4"}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"startDate"},"value":{"kind":"EnumValue","value":"desc"}}]}},{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"startDate"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"gte"},"value":{"kind":"Variable","name":{"kind":"Name","value":"now"}}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"EventInfo"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PagePublicNotices"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithDefaultRelationships"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicNotices"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"take"},"value":{"kind":"IntValue","value":"5"}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"urgency"},"value":{"kind":"EnumValue","value":"desc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}},{"kind":"Field","name":{"kind":"Name","value":"publishAt"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublicNoticeFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TopicList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Topic"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"TopicFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PageItem"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActionList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ActionFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExternalActionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExternalLink"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"url"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode<BasePageInfoFragment, unknown>;
export const DistrictDetailFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DistrictDetailFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssemblyDistrict"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"memberName"}},{"kind":"Field","name":{"kind":"Name","value":"photo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<DistrictDetailFieldsFragment, unknown>;
export const DistrictListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DistrictList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssemblyDistrict"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DistrictDetailFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DistrictDetailFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssemblyDistrict"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"memberName"}},{"kind":"Field","name":{"kind":"Name","value":"photo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<DistrictListFragment, unknown>;
export const ServiceFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ServiceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Service"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<ServiceFieldsFragment, unknown>;
export const ServiceListFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ServiceList"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Service"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ServiceFields"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ServiceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Service"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<ServiceListFragment, unknown>;
export const PublicNoticeInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublicNoticeInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PublicNotice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"heroImage"}},{"kind":"Field","name":{"kind":"Name","value":"urgency"}}]}}]} as unknown as DocumentNode<PublicNoticeInfoFragment, unknown>;
export const GetDocumentCollectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDocumentCollection"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderBy"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DocumentOrderByInput"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"take"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"7"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"skip"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"0"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"documentCollection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"documents"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderBy"}}},{"kind":"Argument","name":{"kind":"Name","value":"take"},"value":{"kind":"Variable","name":{"kind":"Name","value":"take"}}},{"kind":"Argument","name":{"kind":"Name","value":"skip"},"value":{"kind":"Variable","name":{"kind":"Name","value":"skip"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentLink"}}]}},{"kind":"Field","name":{"kind":"Name","value":"documentsCount"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentLink"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}}]} as unknown as DocumentNode<GetDocumentCollectionQuery, GetDocumentCollectionQueryVariables>;
export const GetInternalLinkDataDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetInternalLinkData"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"list"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getInternalLink"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"type"},"value":{"kind":"Variable","name":{"kind":"Name","value":"list"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePageWithSlug"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BasePage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Url"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetInternalLinkDataQuery, GetInternalLinkDataQueryVariables>;
export const GetDocumentCollectionWidgetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDocumentCollectionWidget"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DocumentCollectionWhereUniqueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"documentCollection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentCollectionDisplay"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentButton"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Document"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tagsCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"equals"},"value":{"kind":"StringValue","value":"cmj28e98u000ffbssetb09ir8","block":false}}]}}]}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DocumentCollectionDisplay"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DocumentCollection"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"documents"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"DocumentButton"}}]}}]}}]} as unknown as DocumentNode<GetDocumentCollectionWidgetQuery, GetDocumentCollectionWidgetQueryVariables>;