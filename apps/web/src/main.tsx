import { ApolloProvider } from '@apollo/client/react';
import { client } from '@/graphql/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import { GlobalErrorBoundary } from '@/components/feedback/GlobalErrorBoundary';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <GlobalErrorBoundary>
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    </GlobalErrorBoundary>
  </StrictMode>,
);
