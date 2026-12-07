/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment DocumentCollectionDisplay on DocumentCollection {\n    title\n    documents(orderBy:  {\n       title: asc\n    }) {\n      id\n      ...DocumentButton\n    }\n  }\n": typeof types.DocumentCollectionDisplayFragmentDoc,
    "\n  fragment DocumentButton on Document {\n    title\n    file {\n      url \n      filename\n      filesize\n    }\n    tagsCount (where:  {\n      id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n": typeof types.DocumentButtonFragmentDoc,
    "\n  query GetCommunitiesPageMeta {\n    landingPage(where: { title: \"Communities\" }) {\n      title\n      description\n    }\n  }\n": typeof types.GetCommunitiesPageMetaDocument,
    "\n  query CommunitiesPage($now: DateTime!) {\n    landingPage(where: {\n      title: \"Communities\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy: {\n        priority: asc\n      }, take:3) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    cities: communities(where: {\n      type:  {\n         equals: \"city\"\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    towns: communities(where: {\n      type:  {\n         not:  {\n            equals: \"city\"\n         }\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    events(take: 4, orderBy: {\n      startDate: desc\n    }, where: {\n      communities:  {\n         some:  {\n            status:  {\n               equals: \"published\"\n            }\n         }\n      }\n      startDate:  {\n         gte: $now\n      }\n    }) {\n      id\n      ...EventInfo\n    }\n  }\n": typeof types.CommunitiesPageDocument,
    "\n  query GetDepartmentsPageMeta {\n    landingPage(where: { title: \"Departments\" }) {\n      title\n      description\n    }\n  }\n": typeof types.GetDepartmentsPageMetaDocument,
    "\n  query GetDepartmentsPage {\n    landingPage(where: {title: \"Departments\"}) {\n      heroImage\n      title\n      description\n      body\n    }\n  }\n": typeof types.GetDepartmentsPageDocument,
    "\n  query GetGovernmentPageMeta {\n    landingPage(where: { title: \"Government\" }) {\n      title\n      description\n    }\n  }\n": typeof types.GetGovernmentPageMetaDocument,
    "\n  query GovernmentPage($date: DateTime!) {\n    landingPage(where:  {\n       title: \"Government\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy:  {\n         priority: asc\n      }, take:2) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    topic(where: {\n      slug: \"mayor\"\n    }) {\n      title\n      description\n    }\n\n    board(where: {\n      slug: \"assembly\"\n    }) {\n      title\n      description\n    }\n\n    publicNotices(take: 5, orderBy: { urgency: desc }, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] } ) {\n      ...PublicNoticeList\n    }\n  }\n": typeof types.GovernmentPageDocument,
    "\n  query GetHomePage($take: Int, $orderBy: [PublicNoticeOrderByInput!]!, $date: DateTime!) {\n    homePage {\n      id\n      title\n      description\n      heroImage\n      ...ToolbeltItems\n    }\n\n    publicNotices(take: $take, orderBy: $orderBy, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] }) {\n      ...PublicNoticeList\n    }\n\n    ...HomePageHighlights\n  }\n": typeof types.GetHomePageDocument,
    "\n  query GetPrecinctMeta {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      title\n      description\n    }\n  }\n": typeof types.GetPrecinctMetaDocument,
    "\n  query GetPrecinct($now: DateTime!) {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      ...BasePageInfo \n      boards {\n        ...PageList\n      }\n      trails {\n        ...PageList\n      }\n      parks {\n        ...PageList\n      }\n      facilities(orderBy:  {\n         title: asc\n      }) {\n        ...FacilitiesList\n      }            \n    }\n  }\n": typeof types.GetPrecinctDocument,
    "\n  query GetAllPages {\n    boardPage {\n      updatedAt\n    }\n    communities {\n      slug\n      updatedAt\n    }\n    electionsPage {\n      updatedAt\n    }\n    facilities {\n      slug\n      updatedAt\n    }\n    homePage {\n      updatedAt\n    }\n    parks {\n      slug\n      updatedAt\n    }\n    plans {\n      slug\n      updatedAt\n    }\n    publicNotices {\n      slug\n      updatedAt\n    }\n    trails {\n      slug\n      updatedAt\n    }\n  }\n": typeof types.GetAllPagesDocument,
    "\n  fragment PageViewsList on TopPage {\n    pageId\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on AssemblyDistrict {\n        title\n        slug\n      }\n\n      ... on Topic {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n    }\n  }\n": typeof types.PageViewsListFragmentDoc,
    "\n  query GetTopPagesMeta {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      description\n    }\n  }\n": typeof types.GetTopPagesMetaDocument,
    "\n  query GetTopPages($topPagesDate: DateTime!, $trendingPagesDate: DateTime!) {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      heroImage\n      body\n      description\n    }\n\n    highlights(orderBy:  {\n       priority: asc\n    }, take: 8) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard\n    }\n\n    topPages: topPages(\n      after: $topPagesDate\n      take: 10 \n    ) {\n      ...PageViewsList\n    }\n\n    trendingPages: topPages(\n      after: $trendingPagesDate\n      take: 100 \n    ) {\n      ...PageViewsList\n    }\n  }\n": typeof types.GetTopPagesDocument,
    "\n  query GetDocumentCollection($id: ID!, $orderBy: [DocumentOrderByInput!]!, $take: Int = 7, $skip: Int = 0) {\n    documentCollection(where: {\n      id: $id\n    }) {\n      id\n      title\n      documents(orderBy: $orderBy, take: $take, skip: $skip) {\n        id\n        ...DocumentLink\n      }\n      documentsCount\n    }\n  }\n": typeof types.GetDocumentCollectionDocument,
    "\n  query GetInternalLinkData($id: ID!, $list: String!) {\n    getInternalLink(id: $id, type: $list) {\n      ... on BasePageWithSlug {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on Document {\n        title\n        file {\n          url\n        }\n      }\n    }\n  }\n": typeof types.GetInternalLinkDataDocument,
    "\n  fragment BasePageInfo on BasePageWithSlug {\n    id\n    \n    __typename\n    ...PageBody\n    ...HeroImage\n    contacts(orderBy:  {\n       name: asc\n    }) {\n      ...ContactList\n    }\n    documents {\n      ...DocumentList\n    }\n    ...PageEvents\n    ...PagePublicNotices\n    hideSideNav\n\n    ... on BasePageWithDefaultRelationships {\n      topics(orderBy:  {\n        title: asc\n      }) {\n        ...TopicList\n      }\n      communities(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      orgUnits(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n\n      assemblyDistricts(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      services(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      plans(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n    }\n\n    ... on BasePageWithActions {\n      actions(orderBy:  {\n         label: asc\n      }) {\n        ...ActionList\n      }\n    }\n\n    ... on Service {\n      primaryContact {\n        ...ContactList\n      }\n      primaryAction {\n        ...ExternalActionFields\n      }\n      secondaryActions {\n        ...ExternalActionFields\n      }\n    }\n    \n    ... on Plan {\n      effort {\n        ...ExternalActionFields\n      }\n    }\n  }\n": typeof types.BasePageInfoFragmentDoc,
    "\n  fragment ContactFields on Contact {\n    id\n    name\n    phone\n    email\n    title\n    fax\n    website {\n      url {\n        url\n        title\n      }\n      label\n    }\n  }\n": typeof types.ContactFieldsFragmentDoc,
    "\n  fragment DocumentLink on Document {\n    title\n    file {\n      filename\n      url\n    }\n    tagsCount (where:  {\n       id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n": typeof types.DocumentLinkFragmentDoc,
    "\n  fragment ActionFields on InternalLink {\n    id\n    label\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n        title\n        description\n      }\n      ... on Url {\n        id\n        url\n        title\n        description\n      }\n\n      ... on BasePage {\n        id\n        title\n        description\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n        description\n      }\n\n      ... on HomePage {\n        id\n        title\n        description\n      }\n\n      ... on Document {\n        id\n        title\n        description\n        file {\n          url\n        }\n      }\n    }\n  }\n": typeof types.ActionFieldsFragmentDoc,
    "\n  fragment DistrictDetailFields on AssemblyDistrict {\n    id\n    title\n    slug\n    description\n    memberName\n    photo {\n      file {\n        url\n      }\n    }\n  }\n": typeof types.DistrictDetailFieldsFragmentDoc,
    "\n  fragment EventInfo on Event {\n    title\n    description\n    startDate\n  }\n": typeof types.EventInfoFragmentDoc,
    "\n  fragment ExternalActionFields on ExternalLink {\n    id\n    label\n    url {\n      id\n      title\n      url\n    }\n  }\n": typeof types.ExternalActionFieldsFragmentDoc,
    "\n  fragment ActionList on InternalLink {\n    id\n    ...ActionFields\n  }\n": typeof types.ActionListFragmentDoc,
    "\n  fragment PageBody on BasePage {\n    __typename\n    title\n    body\n    description\n  }\n": typeof types.PageBodyFragmentDoc,
    "\n  fragment ContactList on Contact {\n    id,\n    ...ContactFields\n  }\n": typeof types.ContactListFragmentDoc,
    "\n  fragment DistrictList on AssemblyDistrict {\n    id\n    ...DistrictDetailFields\n  }\n": typeof types.DistrictListFragmentDoc,
    "\n  fragment DocumentList on Document {\n    id\n    title\n    file {\n      url\n    }\n    ...DocumentLink\n  }\n": typeof types.DocumentListFragmentDoc,
    "\n    fragment PageEvents on BasePageWithDefaultRelationships {\n      events(take: 4, orderBy:  {\n        startDate: desc\n      }, where:  {\n        startDate:  {\n            gte: $now\n        }\n      }) {\n        id\n        ...EventInfo\n      }      \n    }\n": typeof types.PageEventsFragmentDoc,
    "\n  fragment FacilitiesList on Facility {\n    id\n    title\n    slug\n    description\n  }\n": typeof types.FacilitiesListFragmentDoc,
    "\n  fragment HeroImage on BasePage {\n    heroImage\n  }\n": typeof types.HeroImageFragmentDoc,
    "\n  fragment PageItem on BasePageWithSlug {\n    __typename\n    title\n    slug\n    description\n  }\n": typeof types.PageItemFragmentDoc,
    "\n  fragment PageList on BasePageWithSlug {\n    id\n    ...PageItem\n  }\n": typeof types.PageListFragmentDoc,
    "\n  fragment PagePublicNotices on BasePageWithDefaultRelationships {\n    publicNotices(take: 5, orderBy: { urgency: desc }) {\n      id\n      urgency\n      publishAt\n      ...PublicNoticeFields\n    }\n  }\n": typeof types.PagePublicNoticesFragmentDoc,
    "\n  fragment ServiceList on Service {\n    id\n    ...ServiceFields\n  }\n": typeof types.ServiceListFragmentDoc,
    "\n  fragment ToolbeltItems on HomePage {\n    featuredItems(take: 9, orderBy: {order: asc}) {\n      id\n      ...ToolbeltHighlight\n    }\n  }\n": typeof types.ToolbeltItemsFragmentDoc,
    "\n  fragment TopicList on Topic {\n    id\n    ...TopicFields\n  }\n": typeof types.TopicListFragmentDoc,
    "\n  fragment PublicNoticeFields on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n": typeof types.PublicNoticeFieldsFragmentDoc,
    "\n  fragment PublicNoticeInfo on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n": typeof types.PublicNoticeInfoFragmentDoc,
    "\n  fragment ServiceFields on Service {\n    id\n    title\n    slug\n    description\n  }\n": typeof types.ServiceFieldsFragmentDoc,
    "\n    fragment TopicFields on Topic {\n    id\n    title\n    slug\n    description\n  }\n": typeof types.TopicFieldsFragmentDoc,
    "\n  fragment ToolbeltHighlight on featuredItem {\n    icon\n    linkedItem {\n      label      \n      item {\n        __typename\n        ... on BasePageWithSlug {\n          id\n          slug\n          title\n        }\n\n        ... on Url {\n          id\n          url\n          title          \n        }\n\n        ... on BasePage {\n          id\n          title\n        }\n      }\n    }\n  }\n": typeof types.ToolbeltHighlightFragmentDoc,
    "\n  fragment HomePageHighlightCard on Highlight {\n    title\n    image\n    message\n    linkedItem {\n      label\n      item {\n        __typename\n        ... on BasePageWithSlug {\n          slug\n          title\n        }\n        ... on Url {\n          url\n          title\n        }\n\n        ... on BasePage {\n          title\n        }\n\n        ... on ElectionsPage {\n          title\n        }\n      }\n    }\n  }\n": typeof types.HomePageHighlightCardFragmentDoc,
    "\n  fragment HomePageHighlights on Query {\n    highlights(orderBy:  {\n       priority: asc\n    }) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard \n    }\n  }\n": typeof types.HomePageHighlightsFragmentDoc,
    "\n  fragment PublicNoticeList on PublicNotice {\n    id\n    urgency\n    publishAt\n    ...PublicNoticeFields\n  }\n": typeof types.PublicNoticeListFragmentDoc,
    "\n  query GetDocumentCollectionWidget($where: DocumentCollectionWhereUniqueInput!) {\n    documentCollection(where: $where) {\n      ...DocumentCollectionDisplay\n    }\n  }\n": typeof types.GetDocumentCollectionWidgetDocument,
};
const documents: Documents = {
    "\n  fragment DocumentCollectionDisplay on DocumentCollection {\n    title\n    documents(orderBy:  {\n       title: asc\n    }) {\n      id\n      ...DocumentButton\n    }\n  }\n": types.DocumentCollectionDisplayFragmentDoc,
    "\n  fragment DocumentButton on Document {\n    title\n    file {\n      url \n      filename\n      filesize\n    }\n    tagsCount (where:  {\n      id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n": types.DocumentButtonFragmentDoc,
    "\n  query GetCommunitiesPageMeta {\n    landingPage(where: { title: \"Communities\" }) {\n      title\n      description\n    }\n  }\n": types.GetCommunitiesPageMetaDocument,
    "\n  query CommunitiesPage($now: DateTime!) {\n    landingPage(where: {\n      title: \"Communities\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy: {\n        priority: asc\n      }, take:3) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    cities: communities(where: {\n      type:  {\n         equals: \"city\"\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    towns: communities(where: {\n      type:  {\n         not:  {\n            equals: \"city\"\n         }\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    events(take: 4, orderBy: {\n      startDate: desc\n    }, where: {\n      communities:  {\n         some:  {\n            status:  {\n               equals: \"published\"\n            }\n         }\n      }\n      startDate:  {\n         gte: $now\n      }\n    }) {\n      id\n      ...EventInfo\n    }\n  }\n": types.CommunitiesPageDocument,
    "\n  query GetDepartmentsPageMeta {\n    landingPage(where: { title: \"Departments\" }) {\n      title\n      description\n    }\n  }\n": types.GetDepartmentsPageMetaDocument,
    "\n  query GetDepartmentsPage {\n    landingPage(where: {title: \"Departments\"}) {\n      heroImage\n      title\n      description\n      body\n    }\n  }\n": types.GetDepartmentsPageDocument,
    "\n  query GetGovernmentPageMeta {\n    landingPage(where: { title: \"Government\" }) {\n      title\n      description\n    }\n  }\n": types.GetGovernmentPageMetaDocument,
    "\n  query GovernmentPage($date: DateTime!) {\n    landingPage(where:  {\n       title: \"Government\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy:  {\n         priority: asc\n      }, take:2) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    topic(where: {\n      slug: \"mayor\"\n    }) {\n      title\n      description\n    }\n\n    board(where: {\n      slug: \"assembly\"\n    }) {\n      title\n      description\n    }\n\n    publicNotices(take: 5, orderBy: { urgency: desc }, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] } ) {\n      ...PublicNoticeList\n    }\n  }\n": types.GovernmentPageDocument,
    "\n  query GetHomePage($take: Int, $orderBy: [PublicNoticeOrderByInput!]!, $date: DateTime!) {\n    homePage {\n      id\n      title\n      description\n      heroImage\n      ...ToolbeltItems\n    }\n\n    publicNotices(take: $take, orderBy: $orderBy, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] }) {\n      ...PublicNoticeList\n    }\n\n    ...HomePageHighlights\n  }\n": types.GetHomePageDocument,
    "\n  query GetPrecinctMeta {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      title\n      description\n    }\n  }\n": types.GetPrecinctMetaDocument,
    "\n  query GetPrecinct($now: DateTime!) {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      ...BasePageInfo \n      boards {\n        ...PageList\n      }\n      trails {\n        ...PageList\n      }\n      parks {\n        ...PageList\n      }\n      facilities(orderBy:  {\n         title: asc\n      }) {\n        ...FacilitiesList\n      }            \n    }\n  }\n": types.GetPrecinctDocument,
    "\n  query GetAllPages {\n    boardPage {\n      updatedAt\n    }\n    communities {\n      slug\n      updatedAt\n    }\n    electionsPage {\n      updatedAt\n    }\n    facilities {\n      slug\n      updatedAt\n    }\n    homePage {\n      updatedAt\n    }\n    parks {\n      slug\n      updatedAt\n    }\n    plans {\n      slug\n      updatedAt\n    }\n    publicNotices {\n      slug\n      updatedAt\n    }\n    trails {\n      slug\n      updatedAt\n    }\n  }\n": types.GetAllPagesDocument,
    "\n  fragment PageViewsList on TopPage {\n    pageId\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on AssemblyDistrict {\n        title\n        slug\n      }\n\n      ... on Topic {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n    }\n  }\n": types.PageViewsListFragmentDoc,
    "\n  query GetTopPagesMeta {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      description\n    }\n  }\n": types.GetTopPagesMetaDocument,
    "\n  query GetTopPages($topPagesDate: DateTime!, $trendingPagesDate: DateTime!) {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      heroImage\n      body\n      description\n    }\n\n    highlights(orderBy:  {\n       priority: asc\n    }, take: 8) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard\n    }\n\n    topPages: topPages(\n      after: $topPagesDate\n      take: 10 \n    ) {\n      ...PageViewsList\n    }\n\n    trendingPages: topPages(\n      after: $trendingPagesDate\n      take: 100 \n    ) {\n      ...PageViewsList\n    }\n  }\n": types.GetTopPagesDocument,
    "\n  query GetDocumentCollection($id: ID!, $orderBy: [DocumentOrderByInput!]!, $take: Int = 7, $skip: Int = 0) {\n    documentCollection(where: {\n      id: $id\n    }) {\n      id\n      title\n      documents(orderBy: $orderBy, take: $take, skip: $skip) {\n        id\n        ...DocumentLink\n      }\n      documentsCount\n    }\n  }\n": types.GetDocumentCollectionDocument,
    "\n  query GetInternalLinkData($id: ID!, $list: String!) {\n    getInternalLink(id: $id, type: $list) {\n      ... on BasePageWithSlug {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on Document {\n        title\n        file {\n          url\n        }\n      }\n    }\n  }\n": types.GetInternalLinkDataDocument,
    "\n  fragment BasePageInfo on BasePageWithSlug {\n    id\n    \n    __typename\n    ...PageBody\n    ...HeroImage\n    contacts(orderBy:  {\n       name: asc\n    }) {\n      ...ContactList\n    }\n    documents {\n      ...DocumentList\n    }\n    ...PageEvents\n    ...PagePublicNotices\n    hideSideNav\n\n    ... on BasePageWithDefaultRelationships {\n      topics(orderBy:  {\n        title: asc\n      }) {\n        ...TopicList\n      }\n      communities(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      orgUnits(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n\n      assemblyDistricts(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      services(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      plans(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n    }\n\n    ... on BasePageWithActions {\n      actions(orderBy:  {\n         label: asc\n      }) {\n        ...ActionList\n      }\n    }\n\n    ... on Service {\n      primaryContact {\n        ...ContactList\n      }\n      primaryAction {\n        ...ExternalActionFields\n      }\n      secondaryActions {\n        ...ExternalActionFields\n      }\n    }\n    \n    ... on Plan {\n      effort {\n        ...ExternalActionFields\n      }\n    }\n  }\n": types.BasePageInfoFragmentDoc,
    "\n  fragment ContactFields on Contact {\n    id\n    name\n    phone\n    email\n    title\n    fax\n    website {\n      url {\n        url\n        title\n      }\n      label\n    }\n  }\n": types.ContactFieldsFragmentDoc,
    "\n  fragment DocumentLink on Document {\n    title\n    file {\n      filename\n      url\n    }\n    tagsCount (where:  {\n       id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n": types.DocumentLinkFragmentDoc,
    "\n  fragment ActionFields on InternalLink {\n    id\n    label\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n        title\n        description\n      }\n      ... on Url {\n        id\n        url\n        title\n        description\n      }\n\n      ... on BasePage {\n        id\n        title\n        description\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n        description\n      }\n\n      ... on HomePage {\n        id\n        title\n        description\n      }\n\n      ... on Document {\n        id\n        title\n        description\n        file {\n          url\n        }\n      }\n    }\n  }\n": types.ActionFieldsFragmentDoc,
    "\n  fragment DistrictDetailFields on AssemblyDistrict {\n    id\n    title\n    slug\n    description\n    memberName\n    photo {\n      file {\n        url\n      }\n    }\n  }\n": types.DistrictDetailFieldsFragmentDoc,
    "\n  fragment EventInfo on Event {\n    title\n    description\n    startDate\n  }\n": types.EventInfoFragmentDoc,
    "\n  fragment ExternalActionFields on ExternalLink {\n    id\n    label\n    url {\n      id\n      title\n      url\n    }\n  }\n": types.ExternalActionFieldsFragmentDoc,
    "\n  fragment ActionList on InternalLink {\n    id\n    ...ActionFields\n  }\n": types.ActionListFragmentDoc,
    "\n  fragment PageBody on BasePage {\n    __typename\n    title\n    body\n    description\n  }\n": types.PageBodyFragmentDoc,
    "\n  fragment ContactList on Contact {\n    id,\n    ...ContactFields\n  }\n": types.ContactListFragmentDoc,
    "\n  fragment DistrictList on AssemblyDistrict {\n    id\n    ...DistrictDetailFields\n  }\n": types.DistrictListFragmentDoc,
    "\n  fragment DocumentList on Document {\n    id\n    title\n    file {\n      url\n    }\n    ...DocumentLink\n  }\n": types.DocumentListFragmentDoc,
    "\n    fragment PageEvents on BasePageWithDefaultRelationships {\n      events(take: 4, orderBy:  {\n        startDate: desc\n      }, where:  {\n        startDate:  {\n            gte: $now\n        }\n      }) {\n        id\n        ...EventInfo\n      }      \n    }\n": types.PageEventsFragmentDoc,
    "\n  fragment FacilitiesList on Facility {\n    id\n    title\n    slug\n    description\n  }\n": types.FacilitiesListFragmentDoc,
    "\n  fragment HeroImage on BasePage {\n    heroImage\n  }\n": types.HeroImageFragmentDoc,
    "\n  fragment PageItem on BasePageWithSlug {\n    __typename\n    title\n    slug\n    description\n  }\n": types.PageItemFragmentDoc,
    "\n  fragment PageList on BasePageWithSlug {\n    id\n    ...PageItem\n  }\n": types.PageListFragmentDoc,
    "\n  fragment PagePublicNotices on BasePageWithDefaultRelationships {\n    publicNotices(take: 5, orderBy: { urgency: desc }) {\n      id\n      urgency\n      publishAt\n      ...PublicNoticeFields\n    }\n  }\n": types.PagePublicNoticesFragmentDoc,
    "\n  fragment ServiceList on Service {\n    id\n    ...ServiceFields\n  }\n": types.ServiceListFragmentDoc,
    "\n  fragment ToolbeltItems on HomePage {\n    featuredItems(take: 9, orderBy: {order: asc}) {\n      id\n      ...ToolbeltHighlight\n    }\n  }\n": types.ToolbeltItemsFragmentDoc,
    "\n  fragment TopicList on Topic {\n    id\n    ...TopicFields\n  }\n": types.TopicListFragmentDoc,
    "\n  fragment PublicNoticeFields on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n": types.PublicNoticeFieldsFragmentDoc,
    "\n  fragment PublicNoticeInfo on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n": types.PublicNoticeInfoFragmentDoc,
    "\n  fragment ServiceFields on Service {\n    id\n    title\n    slug\n    description\n  }\n": types.ServiceFieldsFragmentDoc,
    "\n    fragment TopicFields on Topic {\n    id\n    title\n    slug\n    description\n  }\n": types.TopicFieldsFragmentDoc,
    "\n  fragment ToolbeltHighlight on featuredItem {\n    icon\n    linkedItem {\n      label      \n      item {\n        __typename\n        ... on BasePageWithSlug {\n          id\n          slug\n          title\n        }\n\n        ... on Url {\n          id\n          url\n          title          \n        }\n\n        ... on BasePage {\n          id\n          title\n        }\n      }\n    }\n  }\n": types.ToolbeltHighlightFragmentDoc,
    "\n  fragment HomePageHighlightCard on Highlight {\n    title\n    image\n    message\n    linkedItem {\n      label\n      item {\n        __typename\n        ... on BasePageWithSlug {\n          slug\n          title\n        }\n        ... on Url {\n          url\n          title\n        }\n\n        ... on BasePage {\n          title\n        }\n\n        ... on ElectionsPage {\n          title\n        }\n      }\n    }\n  }\n": types.HomePageHighlightCardFragmentDoc,
    "\n  fragment HomePageHighlights on Query {\n    highlights(orderBy:  {\n       priority: asc\n    }) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard \n    }\n  }\n": types.HomePageHighlightsFragmentDoc,
    "\n  fragment PublicNoticeList on PublicNotice {\n    id\n    urgency\n    publishAt\n    ...PublicNoticeFields\n  }\n": types.PublicNoticeListFragmentDoc,
    "\n  query GetDocumentCollectionWidget($where: DocumentCollectionWhereUniqueInput!) {\n    documentCollection(where: $where) {\n      ...DocumentCollectionDisplay\n    }\n  }\n": types.GetDocumentCollectionWidgetDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DocumentCollectionDisplay on DocumentCollection {\n    title\n    documents(orderBy:  {\n       title: asc\n    }) {\n      id\n      ...DocumentButton\n    }\n  }\n"): (typeof documents)["\n  fragment DocumentCollectionDisplay on DocumentCollection {\n    title\n    documents(orderBy:  {\n       title: asc\n    }) {\n      id\n      ...DocumentButton\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DocumentButton on Document {\n    title\n    file {\n      url \n      filename\n      filesize\n    }\n    tagsCount (where:  {\n      id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n"): (typeof documents)["\n  fragment DocumentButton on Document {\n    title\n    file {\n      url \n      filename\n      filesize\n    }\n    tagsCount (where:  {\n      id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetCommunitiesPageMeta {\n    landingPage(where: { title: \"Communities\" }) {\n      title\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetCommunitiesPageMeta {\n    landingPage(where: { title: \"Communities\" }) {\n      title\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query CommunitiesPage($now: DateTime!) {\n    landingPage(where: {\n      title: \"Communities\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy: {\n        priority: asc\n      }, take:3) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    cities: communities(where: {\n      type:  {\n         equals: \"city\"\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    towns: communities(where: {\n      type:  {\n         not:  {\n            equals: \"city\"\n         }\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    events(take: 4, orderBy: {\n      startDate: desc\n    }, where: {\n      communities:  {\n         some:  {\n            status:  {\n               equals: \"published\"\n            }\n         }\n      }\n      startDate:  {\n         gte: $now\n      }\n    }) {\n      id\n      ...EventInfo\n    }\n  }\n"): (typeof documents)["\n  query CommunitiesPage($now: DateTime!) {\n    landingPage(where: {\n      title: \"Communities\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy: {\n        priority: asc\n      }, take:3) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    cities: communities(where: {\n      type:  {\n         equals: \"city\"\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    towns: communities(where: {\n      type:  {\n         not:  {\n            equals: \"city\"\n         }\n      }\n    }) {\n      id\n      title\n      slug\n    }\n\n    events(take: 4, orderBy: {\n      startDate: desc\n    }, where: {\n      communities:  {\n         some:  {\n            status:  {\n               equals: \"published\"\n            }\n         }\n      }\n      startDate:  {\n         gte: $now\n      }\n    }) {\n      id\n      ...EventInfo\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetDepartmentsPageMeta {\n    landingPage(where: { title: \"Departments\" }) {\n      title\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetDepartmentsPageMeta {\n    landingPage(where: { title: \"Departments\" }) {\n      title\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetDepartmentsPage {\n    landingPage(where: {title: \"Departments\"}) {\n      heroImage\n      title\n      description\n      body\n    }\n  }\n"): (typeof documents)["\n  query GetDepartmentsPage {\n    landingPage(where: {title: \"Departments\"}) {\n      heroImage\n      title\n      description\n      body\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetGovernmentPageMeta {\n    landingPage(where: { title: \"Government\" }) {\n      title\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetGovernmentPageMeta {\n    landingPage(where: { title: \"Government\" }) {\n      title\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GovernmentPage($date: DateTime!) {\n    landingPage(where:  {\n       title: \"Government\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy:  {\n         priority: asc\n      }, take:2) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    topic(where: {\n      slug: \"mayor\"\n    }) {\n      title\n      description\n    }\n\n    board(where: {\n      slug: \"assembly\"\n    }) {\n      title\n      description\n    }\n\n    publicNotices(take: 5, orderBy: { urgency: desc }, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] } ) {\n      ...PublicNoticeList\n    }\n  }\n"): (typeof documents)["\n  query GovernmentPage($date: DateTime!) {\n    landingPage(where:  {\n       title: \"Government\"\n    }) {\n      heroImage\n      title\n      description\n      body\n      highlights(orderBy:  {\n         priority: asc\n      }, take:2) {\n        id\n        createdAt\n        priority\n        ...HomePageHighlightCard\n      }\n    }\n\n    topic(where: {\n      slug: \"mayor\"\n    }) {\n      title\n      description\n    }\n\n    board(where: {\n      slug: \"assembly\"\n    }) {\n      title\n      description\n    }\n\n    publicNotices(take: 5, orderBy: { urgency: desc }, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] } ) {\n      ...PublicNoticeList\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetHomePage($take: Int, $orderBy: [PublicNoticeOrderByInput!]!, $date: DateTime!) {\n    homePage {\n      id\n      title\n      description\n      heroImage\n      ...ToolbeltItems\n    }\n\n    publicNotices(take: $take, orderBy: $orderBy, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] }) {\n      ...PublicNoticeList\n    }\n\n    ...HomePageHighlights\n  }\n"): (typeof documents)["\n  query GetHomePage($take: Int, $orderBy: [PublicNoticeOrderByInput!]!, $date: DateTime!) {\n    homePage {\n      id\n      title\n      description\n      heroImage\n      ...ToolbeltItems\n    }\n\n    publicNotices(take: $take, orderBy: $orderBy, where: { OR: [{ unpublishAt: { gte: $date } }, { unpublishAt: { equals: null} }] }) {\n      ...PublicNoticeList\n    }\n\n    ...HomePageHighlights\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetPrecinctMeta {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      title\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetPrecinctMeta {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      title\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetPrecinct($now: DateTime!) {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      ...BasePageInfo \n      boards {\n        ...PageList\n      }\n      trails {\n        ...PageList\n      }\n      parks {\n        ...PageList\n      }\n      facilities(orderBy:  {\n         title: asc\n      }) {\n        ...FacilitiesList\n      }            \n    }\n  }\n"): (typeof documents)["\n  query GetPrecinct($now: DateTime!) {\n    topic(where: { slug: \"precinct-and-polling-places\" }) {\n      ...BasePageInfo \n      boards {\n        ...PageList\n      }\n      trails {\n        ...PageList\n      }\n      parks {\n        ...PageList\n      }\n      facilities(orderBy:  {\n         title: asc\n      }) {\n        ...FacilitiesList\n      }            \n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetAllPages {\n    boardPage {\n      updatedAt\n    }\n    communities {\n      slug\n      updatedAt\n    }\n    electionsPage {\n      updatedAt\n    }\n    facilities {\n      slug\n      updatedAt\n    }\n    homePage {\n      updatedAt\n    }\n    parks {\n      slug\n      updatedAt\n    }\n    plans {\n      slug\n      updatedAt\n    }\n    publicNotices {\n      slug\n      updatedAt\n    }\n    trails {\n      slug\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  query GetAllPages {\n    boardPage {\n      updatedAt\n    }\n    communities {\n      slug\n      updatedAt\n    }\n    electionsPage {\n      updatedAt\n    }\n    facilities {\n      slug\n      updatedAt\n    }\n    homePage {\n      updatedAt\n    }\n    parks {\n      slug\n      updatedAt\n    }\n    plans {\n      slug\n      updatedAt\n    }\n    publicNotices {\n      slug\n      updatedAt\n    }\n    trails {\n      slug\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageViewsList on TopPage {\n    pageId\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on AssemblyDistrict {\n        title\n        slug\n      }\n\n      ... on Topic {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PageViewsList on TopPage {\n    pageId\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on AssemblyDistrict {\n        title\n        slug\n      }\n\n      ... on Topic {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetTopPagesMeta {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetTopPagesMeta {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetTopPages($topPagesDate: DateTime!, $trendingPagesDate: DateTime!) {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      heroImage\n      body\n      description\n    }\n\n    highlights(orderBy:  {\n       priority: asc\n    }, take: 8) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard\n    }\n\n    topPages: topPages(\n      after: $topPagesDate\n      take: 10 \n    ) {\n      ...PageViewsList\n    }\n\n    trendingPages: topPages(\n      after: $trendingPagesDate\n      take: 100 \n    ) {\n      ...PageViewsList\n    }\n  }\n"): (typeof documents)["\n  query GetTopPages($topPagesDate: DateTime!, $trendingPagesDate: DateTime!) {\n    landingPage(where: { title: \"Top Pages\" }) {\n      title\n      heroImage\n      body\n      description\n    }\n\n    highlights(orderBy:  {\n       priority: asc\n    }, take: 8) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard\n    }\n\n    topPages: topPages(\n      after: $topPagesDate\n      take: 10 \n    ) {\n      ...PageViewsList\n    }\n\n    trendingPages: topPages(\n      after: $trendingPagesDate\n      take: 100 \n    ) {\n      ...PageViewsList\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetDocumentCollection($id: ID!, $orderBy: [DocumentOrderByInput!]!, $take: Int = 7, $skip: Int = 0) {\n    documentCollection(where: {\n      id: $id\n    }) {\n      id\n      title\n      documents(orderBy: $orderBy, take: $take, skip: $skip) {\n        id\n        ...DocumentLink\n      }\n      documentsCount\n    }\n  }\n"): (typeof documents)["\n  query GetDocumentCollection($id: ID!, $orderBy: [DocumentOrderByInput!]!, $take: Int = 7, $skip: Int = 0) {\n    documentCollection(where: {\n      id: $id\n    }) {\n      id\n      title\n      documents(orderBy: $orderBy, take: $take, skip: $skip) {\n        id\n        ...DocumentLink\n      }\n      documentsCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetInternalLinkData($id: ID!, $list: String!) {\n    getInternalLink(id: $id, type: $list) {\n      ... on BasePageWithSlug {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on Document {\n        title\n        file {\n          url\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetInternalLinkData($id: ID!, $list: String!) {\n    getInternalLink(id: $id, type: $list) {\n      ... on BasePageWithSlug {\n        title\n        slug\n      }\n\n      ... on BasePage {\n        title\n      }\n\n      ... on Url {\n        title\n        url\n      }\n\n      ... on Document {\n        title\n        file {\n          url\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment BasePageInfo on BasePageWithSlug {\n    id\n    \n    __typename\n    ...PageBody\n    ...HeroImage\n    contacts(orderBy:  {\n       name: asc\n    }) {\n      ...ContactList\n    }\n    documents {\n      ...DocumentList\n    }\n    ...PageEvents\n    ...PagePublicNotices\n    hideSideNav\n\n    ... on BasePageWithDefaultRelationships {\n      topics(orderBy:  {\n        title: asc\n      }) {\n        ...TopicList\n      }\n      communities(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      orgUnits(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n\n      assemblyDistricts(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      services(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      plans(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n    }\n\n    ... on BasePageWithActions {\n      actions(orderBy:  {\n         label: asc\n      }) {\n        ...ActionList\n      }\n    }\n\n    ... on Service {\n      primaryContact {\n        ...ContactList\n      }\n      primaryAction {\n        ...ExternalActionFields\n      }\n      secondaryActions {\n        ...ExternalActionFields\n      }\n    }\n    \n    ... on Plan {\n      effort {\n        ...ExternalActionFields\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment BasePageInfo on BasePageWithSlug {\n    id\n    \n    __typename\n    ...PageBody\n    ...HeroImage\n    contacts(orderBy:  {\n       name: asc\n    }) {\n      ...ContactList\n    }\n    documents {\n      ...DocumentList\n    }\n    ...PageEvents\n    ...PagePublicNotices\n    hideSideNav\n\n    ... on BasePageWithDefaultRelationships {\n      topics(orderBy:  {\n        title: asc\n      }) {\n        ...TopicList\n      }\n      communities(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      orgUnits(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n\n      assemblyDistricts(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      services(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n      plans(orderBy:  {\n        title: asc\n      }) {\n        ...PageList\n      }\n    }\n\n    ... on BasePageWithActions {\n      actions(orderBy:  {\n         label: asc\n      }) {\n        ...ActionList\n      }\n    }\n\n    ... on Service {\n      primaryContact {\n        ...ContactList\n      }\n      primaryAction {\n        ...ExternalActionFields\n      }\n      secondaryActions {\n        ...ExternalActionFields\n      }\n    }\n    \n    ... on Plan {\n      effort {\n        ...ExternalActionFields\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ContactFields on Contact {\n    id\n    name\n    phone\n    email\n    title\n    fax\n    website {\n      url {\n        url\n        title\n      }\n      label\n    }\n  }\n"): (typeof documents)["\n  fragment ContactFields on Contact {\n    id\n    name\n    phone\n    email\n    title\n    fax\n    website {\n      url {\n        url\n        title\n      }\n      label\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DocumentLink on Document {\n    title\n    file {\n      filename\n      url\n    }\n    tagsCount (where:  {\n       id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n"): (typeof documents)["\n  fragment DocumentLink on Document {\n    title\n    file {\n      filename\n      url\n    }\n    tagsCount (where:  {\n       id:  {\n          equals: \"cmj28e98u000ffbssetb09ir8\"\n       }\n    })\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ActionFields on InternalLink {\n    id\n    label\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n        title\n        description\n      }\n      ... on Url {\n        id\n        url\n        title\n        description\n      }\n\n      ... on BasePage {\n        id\n        title\n        description\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n        description\n      }\n\n      ... on HomePage {\n        id\n        title\n        description\n      }\n\n      ... on Document {\n        id\n        title\n        description\n        file {\n          url\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment ActionFields on InternalLink {\n    id\n    label\n    item {\n      __typename\n      ... on BasePageWithSlug {\n        id\n        slug\n        title\n        description\n      }\n      ... on Url {\n        id\n        url\n        title\n        description\n      }\n\n      ... on BasePage {\n        id\n        title\n        description\n      }\n\n      ... on ElectionsPage {\n        id\n        title\n        description\n      }\n\n      ... on HomePage {\n        id\n        title\n        description\n      }\n\n      ... on Document {\n        id\n        title\n        description\n        file {\n          url\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DistrictDetailFields on AssemblyDistrict {\n    id\n    title\n    slug\n    description\n    memberName\n    photo {\n      file {\n        url\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment DistrictDetailFields on AssemblyDistrict {\n    id\n    title\n    slug\n    description\n    memberName\n    photo {\n      file {\n        url\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment EventInfo on Event {\n    title\n    description\n    startDate\n  }\n"): (typeof documents)["\n  fragment EventInfo on Event {\n    title\n    description\n    startDate\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ExternalActionFields on ExternalLink {\n    id\n    label\n    url {\n      id\n      title\n      url\n    }\n  }\n"): (typeof documents)["\n  fragment ExternalActionFields on ExternalLink {\n    id\n    label\n    url {\n      id\n      title\n      url\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ActionList on InternalLink {\n    id\n    ...ActionFields\n  }\n"): (typeof documents)["\n  fragment ActionList on InternalLink {\n    id\n    ...ActionFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageBody on BasePage {\n    __typename\n    title\n    body\n    description\n  }\n"): (typeof documents)["\n  fragment PageBody on BasePage {\n    __typename\n    title\n    body\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ContactList on Contact {\n    id,\n    ...ContactFields\n  }\n"): (typeof documents)["\n  fragment ContactList on Contact {\n    id,\n    ...ContactFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DistrictList on AssemblyDistrict {\n    id\n    ...DistrictDetailFields\n  }\n"): (typeof documents)["\n  fragment DistrictList on AssemblyDistrict {\n    id\n    ...DistrictDetailFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment DocumentList on Document {\n    id\n    title\n    file {\n      url\n    }\n    ...DocumentLink\n  }\n"): (typeof documents)["\n  fragment DocumentList on Document {\n    id\n    title\n    file {\n      url\n    }\n    ...DocumentLink\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n    fragment PageEvents on BasePageWithDefaultRelationships {\n      events(take: 4, orderBy:  {\n        startDate: desc\n      }, where:  {\n        startDate:  {\n            gte: $now\n        }\n      }) {\n        id\n        ...EventInfo\n      }      \n    }\n"): (typeof documents)["\n    fragment PageEvents on BasePageWithDefaultRelationships {\n      events(take: 4, orderBy:  {\n        startDate: desc\n      }, where:  {\n        startDate:  {\n            gte: $now\n        }\n      }) {\n        id\n        ...EventInfo\n      }      \n    }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment FacilitiesList on Facility {\n    id\n    title\n    slug\n    description\n  }\n"): (typeof documents)["\n  fragment FacilitiesList on Facility {\n    id\n    title\n    slug\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment HeroImage on BasePage {\n    heroImage\n  }\n"): (typeof documents)["\n  fragment HeroImage on BasePage {\n    heroImage\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageItem on BasePageWithSlug {\n    __typename\n    title\n    slug\n    description\n  }\n"): (typeof documents)["\n  fragment PageItem on BasePageWithSlug {\n    __typename\n    title\n    slug\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageList on BasePageWithSlug {\n    id\n    ...PageItem\n  }\n"): (typeof documents)["\n  fragment PageList on BasePageWithSlug {\n    id\n    ...PageItem\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PagePublicNotices on BasePageWithDefaultRelationships {\n    publicNotices(take: 5, orderBy: { urgency: desc }) {\n      id\n      urgency\n      publishAt\n      ...PublicNoticeFields\n    }\n  }\n"): (typeof documents)["\n  fragment PagePublicNotices on BasePageWithDefaultRelationships {\n    publicNotices(take: 5, orderBy: { urgency: desc }) {\n      id\n      urgency\n      publishAt\n      ...PublicNoticeFields\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ServiceList on Service {\n    id\n    ...ServiceFields\n  }\n"): (typeof documents)["\n  fragment ServiceList on Service {\n    id\n    ...ServiceFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ToolbeltItems on HomePage {\n    featuredItems(take: 9, orderBy: {order: asc}) {\n      id\n      ...ToolbeltHighlight\n    }\n  }\n"): (typeof documents)["\n  fragment ToolbeltItems on HomePage {\n    featuredItems(take: 9, orderBy: {order: asc}) {\n      id\n      ...ToolbeltHighlight\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment TopicList on Topic {\n    id\n    ...TopicFields\n  }\n"): (typeof documents)["\n  fragment TopicList on Topic {\n    id\n    ...TopicFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PublicNoticeFields on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n"): (typeof documents)["\n  fragment PublicNoticeFields on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PublicNoticeInfo on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n"): (typeof documents)["\n  fragment PublicNoticeInfo on PublicNotice {\n    id\n    title\n    description\n    slug\n    heroImage\n    urgency\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ServiceFields on Service {\n    id\n    title\n    slug\n    description\n  }\n"): (typeof documents)["\n  fragment ServiceFields on Service {\n    id\n    title\n    slug\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n    fragment TopicFields on Topic {\n    id\n    title\n    slug\n    description\n  }\n"): (typeof documents)["\n    fragment TopicFields on Topic {\n    id\n    title\n    slug\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ToolbeltHighlight on featuredItem {\n    icon\n    linkedItem {\n      label      \n      item {\n        __typename\n        ... on BasePageWithSlug {\n          id\n          slug\n          title\n        }\n\n        ... on Url {\n          id\n          url\n          title          \n        }\n\n        ... on BasePage {\n          id\n          title\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment ToolbeltHighlight on featuredItem {\n    icon\n    linkedItem {\n      label      \n      item {\n        __typename\n        ... on BasePageWithSlug {\n          id\n          slug\n          title\n        }\n\n        ... on Url {\n          id\n          url\n          title          \n        }\n\n        ... on BasePage {\n          id\n          title\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment HomePageHighlightCard on Highlight {\n    title\n    image\n    message\n    linkedItem {\n      label\n      item {\n        __typename\n        ... on BasePageWithSlug {\n          slug\n          title\n        }\n        ... on Url {\n          url\n          title\n        }\n\n        ... on BasePage {\n          title\n        }\n\n        ... on ElectionsPage {\n          title\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment HomePageHighlightCard on Highlight {\n    title\n    image\n    message\n    linkedItem {\n      label\n      item {\n        __typename\n        ... on BasePageWithSlug {\n          slug\n          title\n        }\n        ... on Url {\n          url\n          title\n        }\n\n        ... on BasePage {\n          title\n        }\n\n        ... on ElectionsPage {\n          title\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment HomePageHighlights on Query {\n    highlights(orderBy:  {\n       priority: asc\n    }) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard \n    }\n  }\n"): (typeof documents)["\n  fragment HomePageHighlights on Query {\n    highlights(orderBy:  {\n       priority: asc\n    }) {\n      id\n      createdAt\n      priority\n      ...HomePageHighlightCard \n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PublicNoticeList on PublicNotice {\n    id\n    urgency\n    publishAt\n    ...PublicNoticeFields\n  }\n"): (typeof documents)["\n  fragment PublicNoticeList on PublicNotice {\n    id\n    urgency\n    publishAt\n    ...PublicNoticeFields\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetDocumentCollectionWidget($where: DocumentCollectionWhereUniqueInput!) {\n    documentCollection(where: $where) {\n      ...DocumentCollectionDisplay\n    }\n  }\n"): (typeof documents)["\n  query GetDocumentCollectionWidget($where: DocumentCollectionWhereUniqueInput!) {\n    documentCollection(where: $where) {\n      ...DocumentCollectionDisplay\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;