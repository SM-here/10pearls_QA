# API Testing Assignment

Testing the JSONPlaceholder API with Postman and JMeter.

## How to run
- **Postman:** import the files in `postman/` and run the collection.
- **JMeter:** open `jmeter/load_test.jmx` and click Start.

## Results
**Postman:** 17 tests passed, 0 failed.

**JMeter** (10 users, 5 s ramp-up, 5 loops):

- Requests: 50
- Average response time: 45 ms
- Throughput: 11.3 requests/sec
- Error rate: 0%

## Reports
- JMeter results: `reports/summary.csv`
- Screenshots: `screenshots/`

## Analysis
All requests passed. Most were fast, but the slowest took 829 ms.