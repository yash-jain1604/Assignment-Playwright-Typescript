import { Pool, QueryResult, PoolClient } from 'pg';

// Simple PostgreSQL helper for CRUD operations
// Connection string: postgresql://postgres:mypassword@localhost:5432/mydatabase

export class DatabaseHelper {
  private pool: Pool;
  private connectionString: string;

  constructor(connectionString: string = process.env.DATABASE_URL || 'postgresql://postgres:mypassword@localhost:5432/mydatabase') {
    this.connectionString = connectionString;
    this.pool = new Pool({
      connectionString: this.connectionString,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    this.pool.on('error', (err) => {
      console.error('DB pool error:', err);
    });
  }

  // Test connection - just a quick check if DB is up
  async testConnection(): Promise<boolean> {
    try {
      const result = await this.pool.query('SELECT NOW()');
      console.log('✓ Database connection successful');
      return true;
    } catch (error) {
      console.error('✗ Database connection failed:', error);
      return false;
    }
  }

  // Create new record
  async create(tableName: string, data: Record<string, any>): Promise<QueryResult> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');

    const query = `INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${placeholders}) RETURNING *`;

    try {
      const result = await this.pool.query(query, values);
      console.log(`✓ Record inserted in ${tableName}`);
      return result;
    } catch (error) {
      console.error(`✗ Failed to insert in ${tableName}:`, error);
      throw error;
    }
  }

  // Fetch records with optional where conditions
  async read(tableName: string, conditions?: Record<string, any>): Promise<QueryResult> {
    let query = `SELECT * FROM ${tableName}`;
    const values: any[] = [];

    if (conditions && Object.keys(conditions).length > 0) {
      const whereClause = Object.keys(conditions)
        .map((key, i) => `${key} = $${i + 1}`)
        .join(' AND ');
      query += ` WHERE ${whereClause}`;
      values.push(...Object.values(conditions));
    }

    try {
      const result = await this.pool.query(query, values);
      console.log(`✓ Records fetched from ${tableName}`);
      return result;
    } catch (error) {
      console.error(`✗ Failed to read from ${tableName}:`, error);
      throw error;
    }
  }

  // Get record by id
  async readById(tableName: string, id: number): Promise<QueryResult> {
    const query = `SELECT * FROM ${tableName} WHERE id = $1`;

    try {
      const result = await this.pool.query(query, [id]);
      console.log(`✓ Record fetched from ${tableName}`);
      return result;
    } catch (error) {
      console.error(`✗ Failed to read from ${tableName}:`, error);
      throw error;
    }
  }

  // Update existing record by id
  async update(tableName: string, id: number, data: Record<string, any>): Promise<QueryResult> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');

    const query = `UPDATE ${tableName} SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`;

    try {
      const result = await this.pool.query(query, [...values, id]);
      console.log(`✓ Record updated in ${tableName}`);
      return result;
    } catch (error) {
      console.error(`✗ Failed to update ${tableName}:`, error);
      throw error;
    }
  }

  // Delete record by id
  async delete(tableName: string, id: number): Promise<QueryResult> {
    const query = `DELETE FROM ${tableName} WHERE id = $1 RETURNING *`;

    try {
      const result = await this.pool.query(query, [id]);
      console.log(`✓ Record deleted from ${tableName}`);
      return result;
    } catch (error) {
      console.error(`✗ Failed to delete from ${tableName}:`, error);
      throw error;
    }
  }

  // Execute raw SQL
  async query(query: string, values?: any[]): Promise<QueryResult> {
    try {
      const result = await this.pool.query(query, values);
      console.log('✓ Query executed successfully');
      return result;
    } catch (error) {
      console.error('✗ Query execution failed:', error);
      throw error;
    }
  }

  // Run multiple queries in a transaction
  async transaction(queries: Array<{ query: string; values?: any[] }>): Promise<QueryResult[]> {
    const client = await this.pool.connect();
    const results: QueryResult[] = [];

    try {
      await client.query('BEGIN');
      console.log('▶ Transaction started');

      for (const { query, values } of queries) {
        const result = await client.query(query, values);
        results.push(result);
        console.log('✓ Query executed in transaction');
      }

      await client.query('COMMIT');
      console.log('✓ Transaction committed');
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('✗ Transaction rolled back:', error);
      throw error;
    } finally {
      client.release();
    }

    return results;
  }

  // Close all connections
  async close(): Promise<void> {
    try {
      await this.pool.end();
      console.log('✓ Database connection closed');
    } catch (error) {
      console.error('✗ Failed to close connection:', error);
      throw error;
    }
  }

  // Get pool status
  getPoolStatus(): { total: number; idle: number; waiting: number } {
    return {
      total: this.pool.totalCount,
      idle: this.pool.idleCount,
      waiting: this.pool.waitingCount,
    };
  }
}

// Export function to create instance
export const createDatabaseHelper = (connectionString?: string) => {
  return new DatabaseHelper(connectionString);
};
