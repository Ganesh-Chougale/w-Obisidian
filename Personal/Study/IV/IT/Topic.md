Types of Databases:

Usage of Databases based on needs by example of swiggy

1. for Login OTP: Redis (Ram - fast, Every Key has TTL - after period auto delete, Good for - Cache, session, OTP, Rate Limi)
2. for search: Elasticsearch (inverted index - reverse index of search string)
3. For Menu: MongoDb (Custom order, every request has different custom, flexible schema)
4. for Payment: SQL (ACID - if something went wrong between entire payment transactions rollback)
5. for Delivery Location: Casandra (There might be dozens of riders in the roots, undating each 5 secs of location means heavy writes, Casandra distribute it on multiple servers, every write is just a append so writing becomes fast)
6. for receiving location: Neo4j (graph/relationship - which has nodes acts as reference traveling poins)
7. for Suggestion: VoctorDb