import java.util.*;

public class AlienDictionary {

    static String order(String[] words) {
        Map<Character, Set<Character>> graph = new LinkedHashMap<>();
        for (String w : words) {
            for (char c : w.toCharArray()) {
                graph.putIfAbsent(c, new HashSet<>());
            }
        }
        System.out.println(graph.keySet());
        return "";
    }

    public static void main(String[] args) {
        System.out.println(order(new String[]{"wrt", "wrf", "er", "ett", "rftt"}));
    }
}
