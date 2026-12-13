import { Page, TextLink } from '@/components/ui'

export default function NotFound() {
  return (
    <Page label="404 / Not found" title="This page doesn’t exist." intro="The link may be broken, or the page may have moved.">
      <TextLink to="/">Back to the homepage</TextLink>
    </Page>
  )
}
