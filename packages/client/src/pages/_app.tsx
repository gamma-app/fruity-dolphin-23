import type { AppProps } from 'next/app'
import { ChakraProvider } from '@chakra-ui/react'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'
import { themeWithRebrand, toastOptions } from '@interview/ui'
import { UserProvider } from '../context/UserContext'
import AppShell from '../components/Layout/AppShell'

const client = new ApolloClient({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4001/graphql',
  cache: new InMemoryCache(),
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <ChakraProvider theme={themeWithRebrand} toastOptions={toastOptions}>
        <UserProvider>
          <AppShell>
            <Component {...pageProps} />
          </AppShell>
        </UserProvider>
      </ChakraProvider>
    </ApolloProvider>
  )
}
