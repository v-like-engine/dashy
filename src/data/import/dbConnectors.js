/**
 * Database Connectors
 * Connection setup and query interfaces for MongoDB, MySQL, and PostgreSQL
 *
 * Note: In a browser-based application, actual database connections would
 * require a backend server. These connectors provide the UI and connection
 * setup, with mock query capabilities for demonstration.
 */

import { ConnectionStatus, DataSourceType } from '../types';

/**
 * Base Database Connector
 */
class DatabaseConnector {
  constructor(config) {
    this.config = config;
    this.status = ConnectionStatus.DISCONNECTED;
  }

  /**
   * Test connection
   */
  async testConnection() {
    throw new Error('testConnection must be implemented');
  }

  /**
   * Execute query
   */
  async query(sql) {
    throw new Error('query must be implemented');
  }

  /**
   * Get tables list
   */
  async getTables() {
    throw new Error('getTables must be implemented');
  }

  /**
   * Get table data
   */
  async getTableData(tableName, options = {}) {
    throw new Error('getTableData must be implemented');
  }

  /**
   * Disconnect
   */
  async disconnect() {
    this.status = ConnectionStatus.DISCONNECTED;
  }
}

/**
 * MongoDB Connector
 */
export class MongoDBConnector extends DatabaseConnector {
  constructor(config) {
    super(config);
    this.type = DataSourceType.DATABASE_MONGODB;
  }

  async testConnection() {
    this.status = ConnectionStatus.CONNECTING;

    try {
      // In a real app, this would connect to MongoDB via a backend API
      // For now, simulate connection test
      await simulateDelay(1000);

      // Mock connection validation
      if (!this.config.host || !this.config.database) {
        throw new Error('Host and database are required');
      }

      this.status = ConnectionStatus.CONNECTED;
      return {
        success: true,
        message: 'Connected to MongoDB successfully',
        serverInfo: {
          version: '6.0.0',
          host: this.config.host,
          database: this.config.database
        }
      };
    } catch (error) {
      this.status = ConnectionStatus.ERROR;
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getTables() {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    // Mock collections list
    return [
      { name: 'users', type: 'collection', count: 150 },
      { name: 'products', type: 'collection', count: 89 },
      { name: 'orders', type: 'collection', count: 453 }
    ];
  }

  async getTableData(collectionName, options = {}) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    const { limit = 100, skip = 0 } = options;

    // Mock data retrieval
    await simulateDelay(500);

    // Return mock data structure
    return {
      name: collectionName,
      columns: [
        { id: '_id', name: '_id', type: 'string' },
        { id: 'field1', name: 'field1', type: 'string' },
        { id: 'field2', name: 'field2', type: 'number' }
      ],
      rows: Array.from({ length: Math.min(limit, 10) }, (_, i) => ({
        id: `row-${i}`,
        data: {
          _id: `obj-${skip + i}`,
          field1: `Value ${skip + i}`,
          field2: Math.floor(Math.random() * 1000)
        }
      })),
      metadata: {
        total: 100,
        skip,
        limit
      }
    };
  }

  async query(queryObj) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    // Mock query execution
    await simulateDelay(300);

    return {
      success: true,
      data: [],
      message: 'Query executed successfully'
    };
  }
}

/**
 * MySQL Connector
 */
export class MySQLConnector extends DatabaseConnector {
  constructor(config) {
    super(config);
    this.type = DataSourceType.DATABASE_MYSQL;
  }

  async testConnection() {
    this.status = ConnectionStatus.CONNECTING;

    try {
      await simulateDelay(1000);

      if (!this.config.host || !this.config.database) {
        throw new Error('Host and database are required');
      }

      this.status = ConnectionStatus.CONNECTED;
      return {
        success: true,
        message: 'Connected to MySQL successfully',
        serverInfo: {
          version: '8.0.35',
          host: this.config.host,
          database: this.config.database
        }
      };
    } catch (error) {
      this.status = ConnectionStatus.ERROR;
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getTables() {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    // Mock tables list
    return [
      { name: 'customers', type: 'table', rows: 245 },
      { name: 'orders', type: 'table', rows: 789 },
      { name: 'products', type: 'table', rows: 156 }
    ];
  }

  async getTableData(tableName, options = {}) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    const { limit = 100, offset = 0 } = options;

    await simulateDelay(500);

    return {
      name: tableName,
      columns: [
        { id: 'id', name: 'id', type: 'number' },
        { id: 'name', name: 'name', type: 'string' },
        { id: 'value', name: 'value', type: 'number' },
        { id: 'created_at', name: 'created_at', type: 'datetime' }
      ],
      rows: Array.from({ length: Math.min(limit, 10) }, (_, i) => ({
        id: `row-${i}`,
        data: {
          id: offset + i + 1,
          name: `Record ${offset + i + 1}`,
          value: Math.floor(Math.random() * 1000),
          created_at: new Date().toISOString()
        }
      })),
      metadata: {
        total: 100,
        offset,
        limit
      }
    };
  }

  async query(sql) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    await simulateDelay(300);

    return {
      success: true,
      data: [],
      affectedRows: 0,
      message: 'Query executed successfully'
    };
  }
}

/**
 * PostgreSQL Connector
 */
export class PostgreSQLConnector extends DatabaseConnector {
  constructor(config) {
    super(config);
    this.type = DataSourceType.DATABASE_POSTGRESQL;
  }

  async testConnection() {
    this.status = ConnectionStatus.CONNECTING;

    try {
      await simulateDelay(1000);

      if (!this.config.host || !this.config.database) {
        throw new Error('Host and database are required');
      }

      this.status = ConnectionStatus.CONNECTED;
      return {
        success: true,
        message: 'Connected to PostgreSQL successfully',
        serverInfo: {
          version: '15.5',
          host: this.config.host,
          database: this.config.database
        }
      };
    } catch (error) {
      this.status = ConnectionStatus.ERROR;
      return {
        success: false,
        message: error.message
      };
    }
  }

  async getTables() {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    return [
      { name: 'users', type: 'table', rows: 342 },
      { name: 'sessions', type: 'table', rows: 1205 },
      { name: 'analytics', type: 'table', rows: 5678 }
    ];
  }

  async getTableData(tableName, options = {}) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    const { limit = 100, offset = 0 } = options;

    await simulateDelay(500);

    return {
      name: tableName,
      columns: [
        { id: 'id', name: 'id', type: 'number' },
        { id: 'title', name: 'title', type: 'string' },
        { id: 'amount', name: 'amount', type: 'currency' },
        { id: 'updated_at', name: 'updated_at', type: 'datetime' }
      ],
      rows: Array.from({ length: Math.min(limit, 10) }, (_, i) => ({
        id: `row-${i}`,
        data: {
          id: offset + i + 1,
          title: `Entry ${offset + i + 1}`,
          amount: (Math.random() * 10000).toFixed(2),
          updated_at: new Date().toISOString()
        }
      })),
      metadata: {
        total: 100,
        offset,
        limit
      }
    };
  }

  async query(sql) {
    if (this.status !== ConnectionStatus.CONNECTED) {
      throw new Error('Not connected to database');
    }

    await simulateDelay(300);

    return {
      success: true,
      rows: [],
      rowCount: 0,
      message: 'Query executed successfully'
    };
  }
}

/**
 * Create connector instance based on type
 */
export const createConnector = (type, config) => {
  switch (type) {
    case DataSourceType.DATABASE_MONGODB:
      return new MongoDBConnector(config);

    case DataSourceType.DATABASE_MYSQL:
      return new MySQLConnector(config);

    case DataSourceType.DATABASE_POSTGRESQL:
      return new PostgreSQLConnector(config);

    default:
      throw new Error(`Unsupported database type: ${type}`);
  }
};

/**
 * Simulate network delay for demo purposes
 */
const simulateDelay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Get default port for database type
 */
export const getDefaultPort = (type) => {
  const ports = {
    [DataSourceType.DATABASE_MONGODB]: 27017,
    [DataSourceType.DATABASE_MYSQL]: 3306,
    [DataSourceType.DATABASE_POSTGRESQL]: 5432
  };
  return ports[type] || 0;
};

/**
 * Validate connection config
 */
export const validateConnectionConfig = (config) => {
  const errors = [];

  if (!config.host || config.host.trim() === '') {
    errors.push('Host is required');
  }

  if (!config.database || config.database.trim() === '') {
    errors.push('Database name is required');
  }

  if (config.port && (config.port < 1 || config.port > 65535)) {
    errors.push('Port must be between 1 and 65535');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

export default {
  MongoDBConnector,
  MySQLConnector,
  PostgreSQLConnector,
  createConnector,
  getDefaultPort,
  validateConnectionConfig
};
