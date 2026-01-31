import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import TopUpModal from './TopUpModal';
import WithdrawModal from './WithdrawModal';
import TransactionHistory from './TransactionHistory';
import { useTheme } from '../../context/ThemeContext';
const { themeColors } = useTheme();

<ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
  <Text style={{ color: themeColors.text }}>Wallet Balance</Text>
</ScrollView>// 1. Imports: At the very top, grouped logically.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { SomeOtherComponent } from './SomeOtherComponent'; // Internal component
import { formatCurrency } from '../utils/formatters'; // Utility function
import type { UserProfile } from '../types/user'; // Type definition from another file

// 2. Type Definitions: Right after imports, before component definition.
interface MyComponentProps {
  userId: string;
  initialCount?: number;
  onSave: (data: { id: string; count: number }) => void;
}

// 3. Pure Helper Functions / Constants: Outside the component if they don't
//    depend on component state/props and can be reused.
const MAX_COUNT = 100;

const calculateDiscountedPrice = (price: number, discount: number): number => {
  return price * (1 - discount);
};

// 4. Component Definition:
const MyComponent: React.FC<MyComponentProps> = ({ userId, initialCount = 0, onSave }) => {
  // 5. State Hooks: Always at the top level of the component.
  const [count, setCount] = useState<number>(initialCount);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // 6. Effect Hooks: Always at the top level.
  // Effect for fetching data when userId changes
  useEffect(() => {
    const fetchUserProfile = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/users/${userId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch user profile');
        }
        const data: UserProfile = await response.json();
        setUserProfile(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProfile();
  }, [userId]); // Dependency array: re-run effect when userId changes

  // Effect for logging count changes (example of a simple effect)
  useEffect(() => {
    console.log(`Current count is: ${count}`);
    // Optional cleanup function
    return () => {
      console.log('Component unmounted or count effect re-ran');
    };
  }, [count]); // Re-run when count changes

  // 7. Memoized Callbacks: For event handlers or functions that depend on
  //    component scope but should be stable across renders.
  const handleIncrement = useCallback(() => {
    setCount(prevCount => Math.min(prevCount + 1, MAX_COUNT));
  }, []); // No dependencies, so it's stable

  const handleDecrement = useCallback(() => {
    setCount(prevCount => Math.max(prevCount - 1, 0));
  }, []); // No dependencies, so it's stable

  const handleSave = useCallback(() => {
    onSave({ id: userId, count });
  }, [userId, count, onSave]); // Dependencies: re-create if userId, count, or onSave changes

  // 8. Memoized Values: For expensive calculations that depend on props/state.
  const displayCount = useMemo(() => {
    // Example of a more complex calculation that might be expensive
    return count.toLocaleString();
  }, [count]); // Re-calculate only when 'count' changes

  const formattedPrice = useMemo(() => {
    // Example using an external helper
    return formatCurrency(calculateDiscountedPrice(100, 0.1));
  }, []); // No dependencies if price/discount are static, or add them if dynamic

  // 9. Conditional Logic for Rendering:
  if (isLoading) {
    return <div>Loading user profile...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  // 10. JSX Return: All JSX must be within the return statement.
  return (
    <div className="my-component">
      <h2>User Profile for {userProfile?.name || 'N/A'}</h2>
      <p>Email: {userProfile?.email || 'N/A'}</p>

      <p>Current Count: {displayCount}</p>
      <button onClick={handleDecrement} disabled={count === 0}>
        -
      </button>
      <button onClick={handleIncrement} disabled={count === MAX_COUNT}>
        +
      </button>
      <button onClick={handleSave}>Save Data</button>

      <p>Example Price: {formattedPrice}</p>

      <SomeOtherComponent data={userProfile} />
    </div>
  );
};

// 11. Export: At the bottom of the file (common practice).
export default MyComponent;


export default function WalletScreen() {
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);

  const balance = 12450.75;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Wallet</Text>

      <View style={styles.balanceBox}>
        <Text style={styles.balanceLabel}>Current Balance</Text>
        <Text style={styles.balance}>₦{balance.toLocaleString()}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={() => setShowTopUp(true)}>
          <Text style={styles.btnText}>Top Up</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.withdraw]} onPress={() => setShowWithdraw(true)}>
          <Text style={styles.btnText}>Withdraw</Text>
        </TouchableOpacity>
      </View>

      <TransactionHistory />

      {showTopUp && <TopUpModal onClose={() => setShowTopUp(false)} />}
      {showWithdraw && <WithdrawModal onClose={() => setShowWithdraw(false)} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#111', marginBottom: 16 },
  balanceBox: {
    backgroundColor: '#f7f7f7',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  balanceLabel: { color: '#555', fontSize: 14 },
  balance: { fontSize: 26, fontWeight: 'bold', color: '#e50914', marginTop: 6 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  btn: {
    flex: 1,
    marginHorizontal: 6,
    backgroundColor: '#e50914',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  withdraw: { backgroundColor: '#222' },
  btnText: { color: '#fff', fontWeight: '600' },
});