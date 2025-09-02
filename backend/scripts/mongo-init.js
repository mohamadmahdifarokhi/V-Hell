// MongoDB initialization script for V-Hell
db = db.getSiblingDB('vhell');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['telegramId', 'username'],
      properties: {
        telegramId: {
          bsonType: 'string',
          description: 'Telegram ID must be a string and is required'
        },
        username: {
          bsonType: 'string',
          description: 'Username must be a string and is required'
        },
        reputationScore: {
          bsonType: 'number',
          minimum: 0,
          description: 'Reputation score must be a non-negative number'
        }
      }
    }
  }
});

db.createCollection('goals', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'title', 'type', 'startDate', 'endDate', 'accountabilityType'],
      properties: {
        title: {
          bsonType: 'string',
          minLength: 1,
          description: 'Title must be a non-empty string'
        },
        type: {
          enum: ['weekly', 'monthly', 'custom'],
          description: 'Type must be one of the enum values'
        },
        status: {
          enum: ['active', 'completed', 'failed', 'cancelled'],
          description: 'Status must be one of the enum values'
        },
        accountabilityType: {
          enum: ['reputation', 'charity'],
          description: 'Accountability type must be one of the enum values'
        }
      }
    }
  }
});

db.createCollection('reviews');
db.createCollection('notifications');

// Create indexes for better performance
db.users.createIndex({ telegramId: 1 }, { unique: true });
db.users.createIndex({ reputationScore: -1 });
db.users.createIndex({ isActive: 1 });

db.goals.createIndex({ userId: 1 });
db.goals.createIndex({ status: 1 });
db.goals.createIndex({ endDate: 1 });
db.goals.createIndex({ isPublic: 1 });
db.goals.createIndex({ createdAt: -1 });

db.reviews.createIndex({ goalId: 1 });
db.reviews.createIndex({ reviewerId: 1 });
db.reviews.createIndex({ status: 1 });
db.reviews.createIndex({ dueDate: 1 });

db.notifications.createIndex({ userId: 1 });
db.notifications.createIndex({ status: 1 });
db.notifications.createIndex({ type: 1 });
db.notifications.createIndex({ createdAt: -1 });

print('V-Hell database initialized successfully!');
