export const getUser = async () => {
  const res = await fetch('http://localhost:5000/docter');
  const data = await res.json();
  return data;
}

// 🎯 ব্যাকএন্ড এপিআই-এর ওপর ভরসা না করে ফ্রন্টএন্ডেই ম্যাচিং করার কাস্টম লজিক:
export const getUserById = async (userId) => {
  try {
    // প্রথমে সরাসরি ব্যাকএন্ডে ট্রাই করবে
    const res = await fetch(`http://localhost:5000/docter/${userId}`);
    const data = await res.json();
    
    // যদি ব্যাকএন্ড ফাঁকা অবজেক্ট বা এরর দেয়, তবে সব ডেটা এনে ফিল্টার করবে
    if (!data || Object.keys(data).length === 0 || data.message) {
      const allDoctors = await getUser();
      return allDoctors.find(d => d._id === userId || d.id === userId || d.id === Number(userId));
    }
    
    return data;
  } catch (error) {
    // কোনো কারণে এরর খেলে সেফটি ব্যাকআপ হিসেবে সব ডেটা থেকে খুঁজবে
    const allDoctors = await getUser();
    return allDoctors.find(d => d._id === userId || d.id === userId || d.id === Number(userId));
  }
}