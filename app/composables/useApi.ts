interface PageSummary {
  id: string
  title: string
  datePublished: string
  dateModified: string
  seo: {
    title: string
    description: string
  }
}

interface Page extends PageSummary {
  reviewer: {
    name: string
    credentials: string
    affiliation: string
  }
  body: string
}

export const useApi = () => {
  const apiHeaders = {
    'Authorization': 'ZDY0MTg3ZDUtMTVlOS00ZDZmLTk5OTMtNzg2MGE2NGM2ZWZmOiBJZiB5b3Ugc2VlIHRoaXMsIGxldCBtZSBrbm93Lg=='
  }

  const apiUrl = 'https://2gtshonemmlvswaqfcepdjsbqy0rdwth.lambda-url.us-west-2.on.aws'

  return {
    async getPages(): Promise<PageSummary[]> {
      const data = await $fetch<PageSummary[]>(`${apiUrl}/pages`, {
        headers: apiHeaders
      })
      return data || []
    },

    async getPage(id: string): Promise<Page> {
      const data = await $fetch<Page>(`${apiUrl}/pages/${id}`, {
        headers: apiHeaders
      })
      return data
    }
  }
}
