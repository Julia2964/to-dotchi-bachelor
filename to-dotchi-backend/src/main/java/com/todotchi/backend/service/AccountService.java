package com.todotchi.backend.service;

import com.todotchi.backend.dto.LoginResponseDto;
import com.todotchi.backend.dto.ToDotchiDto;
import com.todotchi.backend.entity.Account;
import com.todotchi.backend.entity.ToDotchi;
import com.todotchi.backend.entity.Todo;
import com.todotchi.backend.repository.AccountRepository;
import com.todotchi.backend.repository.ClosetRepository;
import com.todotchi.backend.repository.ToDotchiRepository;
import com.todotchi.backend.repository.TodoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;


/**
 * Service class responsible for managing user accounts.
 * <p>
 * This class contains the business logic for logging in a user with their mail.
 */

@Service
public class AccountService {
    private final AccountRepository repo;
    private final ToDotchiRepository toDotchiRepository;
    private final ToDotchiService toDotchiService;
    private final JwtService jwtService;
    private final ClosetRepository closetRepository;
    private final TodoRepository todoRepository;
    private static final Logger logger = Logger.getLogger(AccountService.class.getName());

    /**
     * Creates a new AccountService with everything it needs to talk to the database
     * and manage ToDotchis properly.
     *
     * @param repo the repository used to access accounts
     * @param toDotchiRepository the repository used to access ToDotchis
     * @param toDotchiService business logic helper for ToDotchi operations
     */
    public AccountService(AccountRepository repo, ToDotchiRepository toDotchiRepository, ToDotchiService toDotchiService, JwtService jwtService, ClosetRepository closetRepository, TodoRepository todoRepository) {
        this.repo = repo;
        this.toDotchiRepository = toDotchiRepository;
        this.toDotchiService = toDotchiService;
        this.jwtService = jwtService;
        this.closetRepository = closetRepository;
        this.todoRepository = todoRepository;
    }

    /**
     * Logs in a user by their email or creates a new account if none exists.
     * If the user has a ToDotchi pet, its current hunger and thirst levels are included in the response.
     *
     * @param mail the user's email address
     * @return a LoginResponseDto containing account info and optionally the ToDotchi data if present
     */
    public LoginResponseDto loginOrCreate(String mail) {
        Account acc = repo.findByMail(mail).orElseGet(() -> repo.save(new Account(mail)));
        String token = jwtService.generateToken(mail);

        //creates todos for test user
        boolean hasTodos = todoRepository.existsByAccount_Mail(mail);
        if (!hasTodos && mail.equals("testuser@example.com")) {
            LocalDateTime now = LocalDateTime.now();

            Todo todo1 = new Todo("Friseurtermin ausmachen.", now.plusDays(1), Todo.Category.other_stuff, 2, false, acc);
            Todo todo2 = new Todo("Data Mining lernen.", now.plusDays(2), Todo.Category.studying, 3, false, acc);
            Todo todo3 = new Todo("Joggen gehen.", now.plusDays(2), Todo.Category.sport, 1, false, acc);
            Todo todo4 = new Todo("Staubsaugen.", now.plusDays(2), Todo.Category.household, 2, false, acc);

            todoRepository.saveAll(List.of(todo1, todo2, todo3, todo4));
            logger.info("Standard-Todos for user '" + mail + "' created.");
        }

        Optional<ToDotchi> maybeToDotchi = toDotchiRepository.findByOwner(acc);

        if (maybeToDotchi.isPresent()) {

            ToDotchi t = maybeToDotchi.get();

            //sets coins for test user to 200
            if (mail.equals("testuser@example.com")) {
                LocalDateTime now = LocalDateTime.now();
                t.setCoins(200);
                t.setLastMeal(now.minusHours(3));
                t.setLastDrink(now.minusHours(3));
                t.setLastFun(now.minusHours(3));
                t.setLastLearn(now.minusHours(3));
                t.setLastSport(now.minusHours(3));
                toDotchiRepository.save(t);
                logger.info("test values for '" + mail + "' set.");
            }

            int hunger = toDotchiService.getCurrentHunger(t);
            int thirst = toDotchiService.getCurrentThirst(t);
            int happiness = toDotchiService.getCurrentHappiness(t);
            int smartness = toDotchiService.getCurrentSmartness(t);
            int sport = toDotchiService.getCurrentSport(t);

            ToDotchiDto dto = new ToDotchiDto(t.getName(), hunger, thirst, happiness, smartness, sport, t.getOwner().getId(), t.getCoins());

            return new LoginResponseDto(acc.getId(), true, dto, token);

            /**
            // ToDotchi löschen falls man nochmal zurücksetzten muss
            toDotchiRepository.delete(maybeToDotchi.get());

            // Rückgabe ohne ToDotchi (wie neu erstellt)
            return new LoginResponseDto(acc.getId(), false, null);
             */
        } else {
            return new LoginResponseDto(acc.getId(), false, null, token);
        }
    }

    /**
     * Finds an account by its ID.
     *
     * @param id the ID of the account to look up
     * @return the Account if found, or null if it doesn't exist
     */
    public Account getById(int id) {
        return repo.findById(id).orElse(null);
    }

    /**
     * Finds an account by its mail.
     *
     * @param mail the mail of the account to look up
     * @return the Account if found, or null if it doesn't exist
     */
    public Account findByMail(String mail) {
        return repo.findByMail(mail).orElse(null);
    }

    @Transactional
    public void resetAccountData(Account account) {
            closetRepository.deleteByUser(account);
            todoRepository.deleteByAccount_Mail(account.getMail());
            toDotchiRepository.deleteByOwner(account);
    }
}
