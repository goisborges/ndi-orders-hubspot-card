import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  Heading,
  Text,
  LoadingSpinner,
  Flex,
  Icon,
  Divider,
  EmptyState,
  ErrorState,
  hubspot,
} from '@hubspot/ui-extensions';

const TARGET_URL = 'https://orders.nationaldental.com/api/hubspot/card-data';

const NDIQuotesCard = ({ context }) => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const objectId = context.crm.objectId;

  useEffect(() => {
    if (!objectId) {
      setError('No contact ID available');
      setLoading(false);
      return;
    }

    hubspot.fetch(`${TARGET_URL}?associatedObjectId=${objectId}`)
      .then(res => res.json())
      .then(data => {
        if (data?.results) {
          setQuotes(data.results);
        } else {
          setQuotes([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch NDI quotes:', err);
        setError('Unable to load quotes');
        setLoading(false);
      });
  }, [objectId]);

  if (loading) {
    return (
      <Card>
        <LoadingSpinner layout="centered" label="Loading quotes..." showLabel />
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <ErrorState title="Unable to load quotes">
          <Text>{error}</Text>
        </ErrorState>
      </Card>
    );
  }

  if (quotes.length === 0) {
    return (
      <Card>
        <EmptyState title="No sent quotes" imageName="emptyStateCharts">
          <Text>No sent quotes found for this contact.</Text>
        </EmptyState>
      </Card>
    );
  }

  return (
    <Card>
      <Box padding="medium">
        <Flex direction="row" align="center" gap="small">
          <Icon name="salesQuote" />
          <Text variant="microcopy">Showing quotes sent in the last 30 days</Text>
        </Flex>
        <Divider size="small" />
        {quotes.map((quote, index) => (
          <Box key={quote.objectId}>
            <Flex direction="row" justify="between" align="center">
              <Flex direction="row" align="center" gap="small">
                <Icon name="tag" size="sm" />
                <Text format={{ fontWeight: 'bold' }}>{quote.title}</Text>
              </Flex>
              <Box flex="none">
                {quote.properties.find(p => p.label === 'Total') && (
                  <Text format={{ fontWeight: 'bold' }}>
                    ${quote.properties.find(p => p.label === 'Total').value}
                  </Text>
                )}
              </Box>
            </Flex>
            <Flex direction="row" gap="medium">
              {quote.properties.find(p => p.label === 'Date') && (
                <Flex direction="row" align="center" gap="extra-small">
                  <Icon name="date" size="sm" />
                  <Text variant="microcopy">
                    {quote.properties.find(p => p.label === 'Date').value}
                  </Text>
                </Flex>
              )}
              {quote.properties.find(p => p.label === 'Rep') && (
                <Flex direction="row" align="center" gap="extra-small">
                  <Icon name="contacts" size="sm" />
                  <Text variant="microcopy">
                    {quote.properties.find(p => p.label === 'Rep').value}
                  </Text>
                </Flex>
              )}
            </Flex>
            {index < quotes.length - 1 && <Divider size="small" />}
          </Box>
        ))}
      </Box>
    </Card>
  );
};

hubspot.extend(({ context }) => <NDIQuotesCard context={context} />);
export default NDIQuotesCard;
