import { ApolloClient, InMemoryCache, gql } from '@apollo/client';

export const client = new ApolloClient({
  uri: '/graphql',
  cache: new InMemoryCache(),
});

export const GET_STATUS = gql`
  query GetStatus {
    getStatus {
      zoneList {
        zone
        state
        elapsedOnSecs
        requestedOnMins
      }
      relayBoardEnabled
    }
  }
`;

export const RUN_ZONE = gql`
  mutation RunZone($zone: Int!, $durationMins: Int!) {
    runZone(zone: $zone, durationMins: $durationMins) {
      relayBoardEnabled
    }
  }
`;

export const RESET_BOARD = gql`
  mutation Reset {
    reset {
      relayBoardEnabled
    }
  }
`;

export const ENABLE_BOARD = gql`
  mutation Enable {
    enable {
      relayBoardEnabled
    }
  }
`;

export const DISABLE_BOARD = gql`
  mutation Disable {
    disable {
      relayBoardEnabled
    }
  }
`;
