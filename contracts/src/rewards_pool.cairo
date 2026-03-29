use starknet::ContractAddress;

#[starknet::contract]
mod RewardsPool {
    use starknet::{ContractAddress, get_caller_address};

    #[storage]
    struct Storage {
        total_rewards: u256,
        user_rewards: LegacyMap<ContractAddress, u256>,
        owner: ContractAddress,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    enum Event {
        RewardAdded: RewardAdded,
        RewardClaimed: RewardClaimed,
    }

    #[derive(Drop, starknet::Event)]
    struct RewardAdded {
        user: ContractAddress,
        amount: u256,
    }

    #[derive(Drop, starknet::Event)]
    struct RewardClaimed {
        user: ContractAddress,
        amount: u256,
    }

    #[constructor]
    fn constructor(ref self: ContractState) {
        self.owner.write(get_caller_address());
    }

    #[external(v0)]
    fn add_reward(ref self: ContractState, user: ContractAddress, amount: u256) {
        assert(get_caller_address() == self.owner.read(), 'Only owner can add rewards');
        let current = self.user_rewards.read(user);
        self.user_rewards.write(user, current + amount);
        self.total_rewards.write(self.total_rewards.read() + amount);
        self.emit(RewardAdded { user, amount });
    }

    #[external(v0)]
    fn get_user_rewards(self: @ContractState, user: ContractAddress) -> u256 {
        self.user_rewards.read(user)
    }

    #[external(v0)]
    fn get_total_rewards(self: @ContractState) -> u256 {
        self.total_rewards.read()
    }
}