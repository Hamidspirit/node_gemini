// test-sessions.js - Run this to test multiple concurrent sessions

async function testSession(sessionNumber) {
  const sessionId = `test_session_${sessionNumber}`;
  
  const questions = [
    'چطور می‌تونم شروع کنم؟',
    'بیشتر توضیح بده',
    'چیز دیگه‌ای هم باید بدونم؟'
  ];
  
  console.log(`\n🧪 Testing Session ${sessionNumber}...`);
  
  for (let i = 0; i < questions.length; i++) {
    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: questions[i],
          sessionId: sessionId
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        console.log(`✅ Session ${sessionNumber} - Message ${i + 1}: OK`);
      } else {
        console.log(`❌ Session ${sessionNumber} - Message ${i + 1}: FAILED`);
      }
      
      // Wait a bit between messages
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      console.log(`❌ Session ${sessionNumber} - Message ${i + 1}: ERROR`, error.message);
    }
  }
  
  console.log(`✅ Session ${sessionNumber} completed!`);
}

async function runStressTest() {
  console.log('🚀 Starting Session Stress Test...\n');
  console.log('Testing 5 concurrent sessions with 3 messages each\n');
  
  // Create 5 concurrent sessions
  const promises = [];
  for (let i = 1; i <= 5; i++) {
    promises.push(testSession(i));
  }
  
  await Promise.all(promises);
  
  console.log('\n✅ All tests completed!');
  console.log('\nCheck http://localhost:3000/api/test/sessions to see all active sessions');
}

runStressTest();