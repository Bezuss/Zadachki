import java.util.*;

public class EvaluateDivision {

    private final Map<String, String> parent = new HashMap<>();
    private final Map<String, Double> ratio = new HashMap<>();

    private void add(String x) {
        parent.putIfAbsent(x, x);
        ratio.putIfAbsent(x, 1.0);
    }

    private String find(String x) {
        String p = parent.get(x);
        if (p.equals(x)) {
            return x;
        }
        String root = find(p);
        ratio.merge(x, ratio.get(p), (own, above) -> p.equals(root) ? own : own * above);
        parent.put(x, root);
        return root;
    }

    private void union(String a, String b, double value) {
        add(a);
        add(b);
        String rootA = find(a);
        String rootB = find(b);
        if (!rootA.equals(rootB)) {
            parent.put(rootA, rootB);
            ratio.put(rootA, value * ratio.get(b) / ratio.get(a));
        }
    }

    private double query(String a, String b) {
        if (!parent.containsKey(a) || !parent.containsKey(b) || !find(a).equals(find(b))) {
            return -1.0;
        }
        return ratio.get(a) / ratio.get(b);
    }

    public static double[] solve(String[][] equations, double[] values, String[][] queries) {
        EvaluateDivision sets = new EvaluateDivision();
        for (int i = 0; i < equations.length; i++) {
            sets.union(equations[i][0], equations[i][1], values[i]);
        }
        double[] answers = new double[queries.length];
        for (int i = 0; i < queries.length; i++) {
            answers[i] = sets.query(queries[i][0], queries[i][1]);
        }
        return answers;
    }

    private static void run(String[][] equations, double[] values, String[][] queries) {
        double[] answers = solve(equations, values, queries);
        for (int i = 0; i < queries.length; i++) {
            System.out.printf("%s / %s = %.5f%n", queries[i][0], queries[i][1], answers[i]);
        }
        System.out.println();
    }

    public static void main(String[] args) {
        run(
            new String[][] {{"a", "b"}, {"b", "c"}},
            new double[] {2.0, 3.0},
            new String[][] {{"a", "c"}, {"b", "a"}, {"a", "e"}, {"a", "a"}, {"x", "x"}}
        );
        run(
            new String[][] {{"a", "b"}, {"c", "d"}, {"b", "d"}},
            new double[] {2.0, 5.0, 4.0},
            new String[][] {{"a", "c"}, {"d", "a"}, {"c", "b"}}
        );
        run(
            new String[][] {{"p", "q"}, {"q", "r"}, {"r", "s"}, {"m", "n"}},
            new double[] {1.5, 2.0, 4.0, 7.0},
            new String[][] {{"p", "s"}, {"s", "q"}, {"p", "m"}, {"n", "m"}}
        );
    }
}
