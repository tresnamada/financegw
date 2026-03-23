import { create } from 'zustand';
import { collection, addDoc, query, getDocs, orderBy, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export type TransactionType = 'in' | 'out';

export interface Transaction {
    id: string;
    name: string;
    amount: number;
    category: string;
    type: TransactionType;
    date: string;
}

export interface Goal {
    id: string;
    name: string;
    target: number;
    current: number;
    date: string;
}

export interface UserProfile {
    uid: string;
    email: string;
    nickname: string;
    initialBalance: number;
}

interface FinanceState {
    user: UserProfile | null;
    transactions: Transaction[];
    goals: Goal[];
    setUser: (user: UserProfile | null) => void;
    setTransactions: (transactions: Transaction[]) => void;
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    fetchTransactions: (uid: string) => Promise<void>;

    fetchGoals: (uid: string) => Promise<void>;
    addGoal: (goal: Omit<Goal, 'id'>) => Promise<void>;
    updateGoalAmount: (id: string, amountToAdd: number) => Promise<void>;
    deleteGoal: (id: string) => Promise<void>;
}

export const useFinanceStore = create<FinanceState>((set, get) => ({
    user: null,
    transactions: [],
    goals: [],
    setUser: (user) => set({ user }),
    setTransactions: (transactions) => set({ transactions }),

    addTransaction: async (newTx) => {
        const user = get().user;
        if (!user) return;
        const docRef = await addDoc(collection(db, 'users', user.uid, 'transactions'), newTx);
        const fullTx = { ...newTx, id: docRef.id };
        set((state) => ({
            transactions: [fullTx, ...state.transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        }));
    },

    deleteTransaction: async (id: string) => {
        const user = get().user;
        if (!user) return;
        await deleteDoc(doc(db, 'users', user.uid, 'transactions', id));
        set((state) => ({ transactions: state.transactions.filter(t => t.id !== id) }));
    },

    fetchTransactions: async (uid: string) => {
        const q = query(collection(db, 'users', uid, 'transactions'), orderBy('date', 'desc'));
        const snapshot = await getDocs(q);
        const txs: Transaction[] = [];
        snapshot.forEach(d => txs.push({ id: d.id, ...d.data() } as Transaction));
        set({ transactions: txs });
    },

    fetchGoals: async (uid: string) => {
        const q = query(collection(db, 'users', uid, 'goals'), orderBy('date', 'asc'));
        const snapshot = await getDocs(q);
        const gls: Goal[] = [];
        snapshot.forEach(d => gls.push({ id: d.id, ...d.data() } as Goal));
        set({ goals: gls });
    },

    addGoal: async (newGoal) => {
        const user = get().user;
        if (!user) return;
        const docRef = await addDoc(collection(db, 'users', user.uid, 'goals'), newGoal);
        const fullGoal = { ...newGoal, id: docRef.id };
        set((state) => ({ goals: [...state.goals, fullGoal] }));
    },

    updateGoalAmount: async (id: string, amountToAdd: number) => {
        const user = get().user;
        if (!user) return;
        const goal = get().goals.find(g => g.id === id);
        if (!goal) return;
        const newCurrent = goal.current + amountToAdd;
        await updateDoc(doc(db, 'users', user.uid, 'goals', id), { current: newCurrent });
        set((state) => ({
            goals: state.goals.map(g => g.id === id ? { ...g, current: newCurrent } : g)
        }));
    },

    deleteGoal: async (id: string) => {
        const user = get().user;
        if (!user) return;
        await deleteDoc(doc(db, 'users', user.uid, 'goals', id));
        set((state) => ({ goals: state.goals.filter(g => g.id !== id) }));
    }
}));
