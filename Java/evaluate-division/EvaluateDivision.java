import java.util.*;

public class EvaluateDivision {

    static Map<String, String> parent = new HashMap<>();
    static Map<String, Double> ratio = new HashMap<>();

    static void add(String x) {
        if (!parent.containsKey(x)) {
            parent.put(x, x);
            ratio.put(x, 1.0);
        }
    }

    static String find(String x) {
        String p = parent.get(x);
        if (p.equals(x)) {
            return x;
        }
        String root = find(p);
        ratio.put(x, ratio.get(x) * ratio.get(p));
        parent.put(x, root);
        return root;
    }

    static void union(String a, String b, double value) {
        add(a);
        add(b);
        String rootA = find(a);
        String rootB = find(b);
        if (rootA.equals(rootB)) {
            return;
        }
        parent.put(rootA, rootB);
        ratio.put(rootA, value * ratio.get(b) / ratio.get(a));
    }

    static double query(String a, String b) {
        if (!parent.containsKey(a) || !parent.containsKey(b)) {
            return -1.0;
        }
        if (!find(a).equals(find(b))) {
            return -1.0;
        }
        return ratio.get(a) / ratio.get(b);
    }

    public static void main(String[] args) {
        union("a", "b", 2.0);
        union("b", "c", 3.0);
        String[][] queries = {{"a", "c"}, {"b", "a"}, {"a", "e"}, {"a", "a"}, {"x", "x"}};
        for (String[] q : queries) {
            System.out.println(q[0] + " / " + q[1] + " = " + query(q[0], q[1]));
        }
    }
}
