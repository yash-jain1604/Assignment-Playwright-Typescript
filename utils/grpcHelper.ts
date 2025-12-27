import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

// gRPC helper for making calls to various services
// Supports all streaming types: unary, server stream, client stream, bidirectional

export class GrpcHelper {
  private clients: Map<string, any> = new Map();
  private channels: Map<string, grpc.Channel> = new Map();
  private endpoints: Map<string, string> = new Map();

  constructor() {
    // Set default endpoints
    this.endpoints.set('grpcbin', 'grpcb.in:443');
    this.endpoints.set('localhost', 'localhost:50051');
  }

  // Load proto and create client
  async createClient(
    serviceName: string,
    protoPath: string,
    serviceDef: string,
    endpoint?: string
  ): Promise<any> {
    try {
      const packageDefinition = protoLoader.loadSync(protoPath, {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
      });

      const rpc = grpc.loadPackageDefinition(packageDefinition) as any;
      const service = rpc[serviceName] || rpc[serviceDef];

      if (!service) {
        throw new Error(`Service ${serviceName} or ${serviceDef} not found`);
      }

      const grpcEndpoint = endpoint || this.endpoints.get(serviceName) || 'localhost:50051';
      const channel = grpc.credentials.createInsecure();
      const client = new service(grpcEndpoint, channel);

      this.clients.set(serviceName, client);
      this.channels.set(serviceName, { close: () => {} } as any);

      console.log(`✓ gRPC client created for ${serviceName}`);
      return client;
    } catch (error) {
      console.error(`✗ Failed to create gRPC client:`, error);
      throw error;
    }
  }

  // Make unary call (single request-response)
  async unaryCall(serviceName: string, method: string, request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const client = this.clients.get(serviceName);
      if (!client) {
        reject(new Error(`Client not found for service: ${serviceName}`));
        return;
      }

      if (!client[method]) {
        reject(new Error(`Method ${method} not found`));
        return;
      }

      try {
        client[method](request, (err: any, response: any) => {
          if (err) {
            console.error(`✗ gRPC call failed:`, err);
            reject(err);
          } else {
            console.log(`✓ gRPC call successful`);
            resolve(response);
          }
        });
      } catch (error) {
        console.error(`✗ Error in gRPC call:`, error);
        reject(error);
      }
    });
  }

  // Server streaming - server sends multiple responses
  serverStreamingCall(serviceName: string, method: string, request: any): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const client = this.clients.get(serviceName);
      if (!client) {
        reject(new Error(`Client not found for service: ${serviceName}`));
        return;
      }

      const responses: any[] = [];

      try {
        const stream = client[method](request);

        stream.on('data', (response: any) => {
          console.log(`✓ Received data from stream`);
          responses.push(response);
        });

        stream.on('end', () => {
          console.log(`✓ Stream ended`);
          resolve(responses);
        });

        stream.on('error', (err: any) => {
          console.error(`✗ Stream error:`, err);
          reject(err);
        });
      } catch (error) {
        console.error(`✗ Error in streaming call:`, error);
        reject(error);
      }
    });
  }

  // Client streaming - client sends multiple requests
  clientStreamingCall(serviceName: string, method: string, requests: any[]): Promise<any> {
    return new Promise((resolve, reject) => {
      const client = this.clients.get(serviceName);
      if (!client) {
        reject(new Error(`Client not found for service: ${serviceName}`));
        return;
      }

      try {
        const stream = client[method]((err: any, response: any) => {
          if (err) {
            console.error(`✗ Client streaming error:`, err);
            reject(err);
          } else {
            console.log(`✓ Client streaming completed`);
            resolve(response);
          }
        });

        for (const request of requests) {
          stream.write(request);
        }

        stream.end();
      } catch (error) {
        console.error(`✗ Error in client streaming:`, error);
        reject(error);
      }
    });
  }

  // Bidirectional streaming - both send and receive multiple messages
  bidiStreamingCall(serviceName: string, method: string, requests: any[]): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const client = this.clients.get(serviceName);
      if (!client) {
        reject(new Error(`Client not found for service: ${serviceName}`));
        return;
      }

      const responses: any[] = [];

      try {
        const stream = client[method]();

        stream.on('data', (response: any) => {
          console.log(`✓ Received data from bidirectional stream`);
          responses.push(response);
        });

        stream.on('end', () => {
          console.log(`✓ Bidirectional stream ended`);
          resolve(responses);
        });

        stream.on('error', (err: any) => {
          console.error(`✗ Bidirectional stream error:`, err);
          reject(err);
        });

        for (const request of requests) {
          stream.write(request);
        }

        stream.end();
      } catch (error) {
        console.error(`✗ Error in bidirectional streaming:`, error);
        reject(error);
      }
    });
  }

  // Create CRUD service client
  async createCrudClient(serviceName: string, baseProtoPath: string): Promise<CrudClient> {
    const client = await this.createClient(serviceName, baseProtoPath, 'CrudService');
    return new CrudClient(this, serviceName);
  }

  // Close client connection
  async closeClient(serviceName: string): Promise<void> {
    try {
      const channel = this.channels.get(serviceName);
      if (channel) {
        (channel as any).close?.();
      }
      this.clients.delete(serviceName);
      this.channels.delete(serviceName);
      console.log(`✓ gRPC client closed`);
    } catch (error) {
      console.error(`✗ Failed to close gRPC client:`, error);
      throw error;
    }
  }

  // Close all connections at once
  async closeAll(): Promise<void> {
    try {
      for (const [serviceName] of this.clients) {
        await this.closeClient(serviceName);
      }
      console.log('✓ All gRPC connections closed');
    } catch (error) {
      console.error(`✗ Error closing connections:`, error);
      throw error;
    }
  }

  // Get client by name
  getClient(serviceName: string): any {
    return this.clients.get(serviceName);
  }

  // Check if client exists
  hasClient(serviceName: string): boolean {
    return this.clients.has(serviceName);
  }
}

// Simple CRUD client wrapper
export class CrudClient {
  constructor(private grpc: GrpcHelper, private serviceName: string) {}

  async create(request: any): Promise<any> {
    return this.grpc.unaryCall(this.serviceName, 'Create', request);
  }

  async read(request: any): Promise<any> {
    return this.grpc.unaryCall(this.serviceName, 'Read', request);
  }

  async readMultiple(request: any): Promise<any[]> {
    return this.grpc.serverStreamingCall(this.serviceName, 'ReadMultiple', request);
  }

  async update(request: any): Promise<any> {
    return this.grpc.unaryCall(this.serviceName, 'Update', request);
  }

  async delete(request: any): Promise<any> {
    return this.grpc.unaryCall(this.serviceName, 'Delete', request);
  }

  async batchCreate(requests: any[]): Promise<any> {
    return this.grpc.clientStreamingCall(this.serviceName, 'BatchCreate', requests);
  }

  async close(): Promise<void> {
    await this.grpc.closeClient(this.serviceName);
  }
}

// Export helper function
export const createGrpcHelper = (): GrpcHelper => {
  return new GrpcHelper();
};
